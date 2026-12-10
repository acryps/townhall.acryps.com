import { Logger } from "@acryps/log";
import { Filler, SerializedFillResult } from ".";
import { PackedPoint, Point } from "../../../interface/point";
import { DbContext, Street } from "../../managed/database";
import { SquareFiller } from "./square";
import { WorkerHandle } from "../../worker";

export class StreetFiller extends Filler<Street> {
	static active: StreetFiller;

	// streets are rendered 10x wider than their configured size
	static widthScale = 10;

	// a single full-width pass over every street (sorted densest/widest first) lets the first streets
	// processed swallow all the space around thinner/lower priority ones before they get a turn, so
	// those end up suffocated - almost nothing assigned. instead, every street first claims only its
	// own width (pass 1), then subsequent passes let streets claim additional surrounding space (still
	// by priority) at doubling distances, capped at 8x the width so this can't run away
	static growthPasses = [1, 2, 4, 8];

	// streets take priority over squares - if a street passes through a square, the square wins
	after = [SquareFiller];

	workerHandle = StreetFillWorkerHandle;

	constructor(
		private database: DbContext
	) {
		super();
	}

	async fetch() {
		return await this.database.street
			.where(street => street.deactivated == null)
			.include(street => street.activeRoute)
			.toArray();
	}

	async obstacles() {
		const properties = await this.database.property
			.where(street => street.deactivated == null)
			.where(property => property.activePlotBoundaryId != null)
			.include(street => street.activePlotBoundary)
			.toArray();

		const obstacles: Point[][] = [];

		for (let property of properties) {
			const activeBoundary = await property.activePlotBoundary.fetch();

			obstacles.push(Point.unpack(activeBoundary.shape));
		}

		return obstacles;
	}

	// priority order used both to sort streets within a pass, and to break ties between streets - the
	// street size + name, exactly as requested: bigger streets claim space before smaller ones, ties
	// broken alphabetically so ordering (and therefore the result) is stable between runs
	rank(a: Street, b: Street) {
		if (a.size == b.size) {
			return a.name?.localeCompare(b.name);
		}

		return b.size - a.size;
	}

	async fill(source: Street) {
		const shape = Point.unpack((await source.activeRoute.fetch()).path);
		const pixels = new Map<PackedPoint, Point>();

		StreetFiller.buffer(shape, source.size * StreetFiller.widthScale, (packed, point) => pixels.set(packed, point));

		return [...pixels.keys()];
	}

	// rasterizes a buffered line (every pixel within `width / 2` of the polyline) directly via scanline
	// fill of the segment's own rectangle, instead of stamping a `width x width` square around every
	// single pixel of the line (the old approach - cost grew with `pathLength * width^2`, which is what
	// made this task take over an hour on long/wide streets).
	//
	// pixels are streamed one segment at a time via `onPixel` instead of being collected into one big
	// per-street `Map` first - a long street at the widest (8x) pass can legitimately cover a huge area,
	// and materializing that whole area as one object (then merging it into the shared map) held two
	// full copies of it in memory at once. streaming keeps the peak footprint down to whatever one
	// segment's own rectangle needs, which is what was running the worker out of memory
	//
	// a square is also stamped on every vertex, so corners and endpoints aren't left with a thin notch
	// where two segment rectangles meet at an angle. that square's side is `capWidth` (defaulting to the
	// full `width`) rather than always `width` - during the growth passes below, `width` is multiplied up
	// to 8x to grow the street's claimed area outward, but the square scales with the *square* of its side,
	// so stamping it at the full grown width on every vertex of a long/dense path would turn into millions
	// of pixels per vertex. the joint gap it closes is always small, so it never needs to grow past the base width
	static buffer(shape: Point[], width: number, onPixel: (packed: PackedPoint, point: Point) => void, capWidth = width) {
		const halfWidth = width / 2;
		const halfCapWidth = capWidth / 2;

		for (let vertex of shape) {
			for (let [packed, point] of Point.fill(Point.bounding([vertex], halfCapWidth))) {
				onPixel(packed, point);
			}
		}

		for (let index = 0; index < shape.length - 1; index++) {
			const start = shape[index];
			const end = shape[index + 1];

			const dx = end.x - start.x;
			const dy = end.y - start.y;
			const length = Math.hypot(dx, dy);

			// coincident points have no direction to offset perpendicular to - the vertex squares above already cover them
			if (!length) {
				continue;
			}

			const nx = -dy / length * halfWidth;
			const ny = dx / length * halfWidth;

			const quad = [
				start.copy(nx, ny),
				end.copy(nx, ny),
				end.copy(-nx, -ny),
				start.copy(-nx, -ny)
			];

			for (let [packed, point] of Point.fill(quad)) {
				onPixel(packed, point);
			}
		}
	}

	async update() {
		const source = await this.fetch();
		source.sort((a, b) => this.rank(a, b));

		// true contains obstacles
		const map = new Map<PackedPoint, Street | true>();

		for (let obstacle of await this.obstacles()) {
			for (let packed of Point.fill(obstacle).keys()) {
				map.set(packed, true);
			}
		}

		// resolve parents
		for (let parent of this.after) {
			const blocked = await parent.active.update();

			for (let point of blocked.filled.keys()) {
				map.set(point, true);
			}
		}

		this.logger.log(`blocked ${map.size.toLocaleString()}b² (obstacles + parents)`);

		// fetch every street's path once up front - it's reused by every growth pass below
		const shapes = new Map<Street, Point[]>();

		for (let item of source) {
			shapes.set(item, Point.unpack((await item.activeRoute.fetch()).path));
		}

		this.logger.log(`${source.length} streets, ${[...shapes.values()].reduce((sum, shape) => sum + shape.length, 0).toLocaleString()} vertices total`);

		const heapUsed = () => `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024).toLocaleString()}mb`;
		const boundaries = new Set<PackedPoint>();

		for (let multiplier of StreetFiller.growthPasses) {
			this.logger.log(`pass x${multiplier}, heap ${heapUsed()}`);

			for (let item of source) {
				const shape = shapes.get(item);

				// the vertex-closing cap always stays at the base (1x) width - it only needs to be big
				// enough to cover the joint between two segments, growing it with the pass multiplier would
				// square its area for no benefit and is what used to run the worker out of memory
				const baseWidth = item.size * StreetFiller.widthScale;
				const width = baseWidth * multiplier;

				// logged before doing any work - if this item is what crashes the worker, the log still
				// shows which street/pass/width was in flight instead of leaving a silent gap
				this.logger.log(`${item.name} x${multiplier} starting, width=${width} vertices=${shape.length} heap=${heapUsed()}`);

				let touched = 0;
				let assigned = 0;

				StreetFiller.buffer(shape, width, (packed) => {
					touched++;
					boundaries.add(packed);

					if (!map.has(packed)) {
						map.set(packed, item);
						assigned++;
					}
				}, baseWidth);

				if (touched > 1_000_000) {
					this.logger.log(`! ${item.name} x${multiplier} touched an unusually large area: width=${width} vertices=${shape.length} touched=${touched.toLocaleString()}b²`);
				}

				this.logger.log(`${item.name} x${multiplier} done, touched=${touched.toLocaleString()}b² assigned=${assigned.toLocaleString()}b² heap=${heapUsed()}`);
			}
		}

		// remove obstacles
		for (let [point, value] of map) {
			if (value === true) {
				map.delete(point);
			}
		}

		return {
			filled: map as Map<PackedPoint, Street>,
			boundaries: [...boundaries]
		};
	}
}

export class StreetFillWorkerHandle extends WorkerHandle {
	static async dispatch(logger: Logger, database: DbContext): Promise<SerializedFillResult<Street>> {
		SquareFiller.active ??= new SquareFiller(database);
		StreetFiller.active ??= new StreetFiller(database);

		const result = await StreetFiller.active.update();

		return {
			filled: [...result.filled],
			boundaries: result.boundaries
		};
	}
}
