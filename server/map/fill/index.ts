import { Logger } from "@acryps/log";
import { PackedPoint, Point } from "../../../interface/point";
import { WorkerDispatch, WorkerHandle } from "../../worker";
import { Task } from "../../scheduler";
import { DbContext } from "../../managed/database";
import { runSquarePass } from "./square";
import { runStreetPass } from "./street";
import { runWaterPass } from "./water";

export type BoundingBox = {
	minimumX: number,
	minimumY: number,
	maximumX: number,
	maximumY: number
};

export function boundsOfShape(points: Point[], growBy = 0): BoundingBox {
	const bounds = Point.bounds(points, growBy);

	return {
		minimumX: bounds.x.min,
		minimumY: bounds.y.min,
		maximumX: bounds.x.max,
		maximumY: bounds.y.max
	};
}

export function boundsOverlap(a: BoundingBox, b: BoundingBox) {
	return a.minimumX <= b.maximumX && a.maximumX >= b.minimumX
		&& a.minimumY <= b.maximumY && a.maximumY >= b.minimumY;
}

// a source item's rectangular reach overlaps a change if either the change happened after this item
// was last filled, or a strictly-higher-priority tier changed somewhere within reach this run
export function isDirty(reach: BoundingBox, activeFillCreated: Date | null, properties: PropertyObstacle[], higherTierChanges: BoundingBox[]) {
	if (!activeFillCreated) {
		return true;
	}

	for (let change of higherTierChanges) {
		if (boundsOverlap(reach, change)) {
			return true;
		}
	}

	for (let property of properties) {
		if (property.changedAt > activeFillCreated && boundsOverlap(reach, property.bounds)) {
			return true;
		}
	}

	return false;
}

// a changed item can affect a same-tier neighbor whose reach overlaps it, even if nothing about that
// neighbor (or any property) changed on its own - and that neighbor's own reprocessing can in turn
// affect a third one, and so on. this saturates: start from the items with a "primary" reason to be
// dirty, then keep absorbing anything whose reach overlaps the growing change set until nothing new
// is found. bounded by the number of items in the tier, and converges in a handful of passes in practice
export function expandCandidates<T extends { reach: BoundingBox }>(items: T[], seeds: T[], externalChanges: BoundingBox[]): Set<T> {
	const changeBounds = [...externalChanges];
	const candidates = new Set<T>();

	for (let item of seeds) {
		candidates.add(item);
		changeBounds.push(item.reach);
	}

	let growing = true;

	while (growing) {
		growing = false;

		for (let item of items) {
			if (!candidates.has(item) && changeBounds.some(bounds => boundsOverlap(item.reach, bounds))) {
				candidates.add(item);
				changeBounds.push(item.reach);
				growing = true;
			}
		}
	}

	return candidates;
}

export type PropertyObstacle = {
	shape: string,
	bounds: BoundingBox,
	active: boolean,

	// the most recent moment this property could have started or stopped being an obstacle
	changedAt: Date
};

// properties are a hard obstacle for every tier, and a property change is the one thing that can dirty
// any of them directly - fetched once per run (metadata only, no pixel work) and reused by all three passes
export async function fetchPropertyObstacles(database: DbContext): Promise<PropertyObstacle[]> {
	const properties = await database.property
		.where(property => property.activePlotBoundaryId != null)
		.include(property => property.activePlotBoundary)
		.toArray();

	const obstacles: PropertyObstacle[] = [];

	for (let property of properties) {
		const boundary = await property.activePlotBoundary.fetch();
		const changedAt = property.deactivated && property.deactivated > boundary.created ? property.deactivated : boundary.created;

		obstacles.push({
			shape: boundary.shape,
			bounds: boundsOfShape(Point.unpack(boundary.shape)),
			active: property.deactivated == null,
			changedAt
		});
	}

	return obstacles;
}

// a 1-pixel-wide diagonal shape (eg. a plot boundary drawn at 45 degrees) only touches itself
// corner-to-corner on the grid - both cells orthogonally beside a diagonal step are left completely
// unblocked, so anything stamped there never actually lands on an obstacle pixel and reads as clear
// even though it's pressed right against the wall. thickening every diagonal step by also blocking
// its two orthogonal "notch" cells closes that gap.
//
// (an earlier version of this stamped a brush along the *entire* outline instead of just these
// notches - that also closes the gap, but it pads every straight edge outward by a pixel too, which
// showed up as a permanent 1-block gap between every property/square and the streets next to them.
// streets never go through this at all for each other, which is why only property/square boundaries
// had the gap - only diagonal steps actually need anything added, straight edges never had a gap to
// begin with)
function closeDiagonalGaps(pixels: Map<PackedPoint, Point>) {
	const additions: Point[] = [];

	for (let point of pixels.values()) {
		for (let dx of [-1, 1]) {
			for (let dy of [-1, 1]) {
				if (pixels.has(point.copy(dx, dy).pack())) {
					additions.push(point.copy(dx, 0), point.copy(0, dy));
				}
			}
		}
	}

	for (let point of additions) {
		pixels.set(point.pack(), point);
	}
}

// marks every pixel of the given (already persisted) plot shapes as blocked - used to treat a
// higher-priority tier's, or a higher-ranked same-tier peer's, current claimed area as an obstacle.
//
// `closeGaps` defaults to on (needed by square/water, which just scanline-fill their own shape and
// check `blocked` pixel-by-pixel - padding is the only way to stop a diagonal slip-through for them).
// the street pass turns it off: its expansion is a proper pathfind now, which has its own "don't cut
// corners" rule (see `expandFromRoute`) that blocks the exact same slip-through with zero padding -
// stacking both would leave the padding's extra cells still marked blocked, which is what was
// causing streets to stop one short of a diagonal wall
export function blockShapes(shapes: string[], into: Map<PackedPoint, true>, closeGaps = true) {
	for (let shape of shapes) {
		const pixels = Point.fill(Point.unpack(shape));

		if (closeGaps) {
			closeDiagonalGaps(pixels);
		}

		for (let packed of pixels.keys()) {
			into.set(packed, true);
		}
	}
}

const orthogonalOffsets = [
	{ dx: 1, dy: 0 }, { dx: -1, dy: 0 }, { dx: 0, dy: 1 }, { dx: 0, dy: -1 }
];

// every pass here is bounded by something discrete (a street's radius cutoff, an obstacle's own
// diagonal-notch padding) that approximates what's really a smooth boundary - which can leave a
// single pixel unclaimed immediately next to that boundary, on both the fill's own side and the
// obstacle's side, even though it's clearly "within" the shape visually. normally invisible (the
// pixel just blends into whatever's beyond it too), but it shows up as a real hole exactly when
// it gets pinched between this item and a *different* type's obstacle on the other sides - hence
// called after each tier's own fill, against that tier's own `blocked` map. closes any unclaimed,
// unblocked cell with at least 3 of its 4 orthogonal neighbors already claimed or blocked -
// propagates in case closing one pocket exposes a neighboring one, but stays strictly local since
// it only ever grows into cells already walled in on 3 sides
export function closePockets(claimed: Map<PackedPoint, Point>, blocked: Map<PackedPoint, true>) {
	let frontier = new Set<PackedPoint>();

	for (let point of claimed.values()) {
		for (let offset of orthogonalOffsets) {
			const packed = point.copy(offset.dx, offset.dy).pack();

			if (!claimed.has(packed) && !blocked.has(packed)) {
				frontier.add(packed);
			}
		}
	}

	while (frontier.size) {
		const next = new Set<PackedPoint>();

		for (let packed of frontier) {
			if (claimed.has(packed) || blocked.has(packed)) {
				continue;
			}

			const point = Point.unpackSingle(packed);

			const surrounded = orthogonalOffsets.filter(offset => {
				const neighborPacked = point.copy(offset.dx, offset.dy).pack();
				return claimed.has(neighborPacked) || blocked.has(neighborPacked);
			}).length;

			if (surrounded >= 3) {
				claimed.set(packed, point);

				for (let offset of orthogonalOffsets) {
					const neighborPacked = point.copy(offset.dx, offset.dy).pack();

					if (!claimed.has(neighborPacked) && !blocked.has(neighborPacked)) {
						next.add(neighborPacked);
					}
				}
			}
		}

		frontier = next;
	}
}

export type Plot = { shape: string, bounds: BoundingBox };

// groups a fill's pixels into its disconnected parts and reduces each to its outline + bounds -
// storing every pixel would be enormous, the outline is all `Point.fill` needs to recreate it later
export function toPlots(pixels: Map<PackedPoint, Point>): Plot[] {
	const plots: Plot[] = [];

	for (let shape of Point.groupShapes(pixels)) {
		// `outlineShapes` (not `outline`) because a connected component here can have an enclosed
		// hole (eg. a small obstacle sitting entirely inside a wide street's claimed area) - this is
		// the version that represents that losslessly, as more than one polygon, instead of silently
		// overfilling it
		for (let outline of Point.outlineShapes(shape)) {
			if (outline.length < 3) {
				continue;
			}

			plots.push({
				shape: Point.pack(outline),
				bounds: boundsOfShape(outline)
			});
		}
	}

	return plots;
}

// order-independent comparison of two plot sets - used to decide whether a freshly recomputed fill
// actually differs from what's currently persisted, so an unchanged recompute never writes a new version
export function samePlots(current: { shape: string }[], next: Plot[]) {
	if (current.length != next.length) {
		return false;
	}

	const a = current.map(plot => plot.shape).sort();
	const b = next.map(plot => plot.shape).sort();

	return a.every((shape, index) => shape == b[index]);
}

// rasterizes a set of (item, shape) plots into a shared pixel map - used both by the tile server
// (reading straight from postgres, no process cache) and could be reused anywhere else that needs
// "what currently covers this area" without caring about history
export function fillPlotsInto<T>(plots: { item: T, shape: string }[], into: Map<PackedPoint, T>) {
	for (let plot of plots) {
		for (let packed of Point.fill(Point.unpack(plot.shape)).keys()) {
			into.set(packed, plot.item);
		}
	}
}

export class FillerTask extends Task {
	static active: FillerTask;

	usesWorker = true;

	// refilled on a change basis, not a time basis - idle until poked
	nextRunAt = Infinity;

	// how long to wait for changes to settle before refilling, reset on every `poke` call
	static readonly debounce = 1000 * 30;

	// an upper bound on that debounce, so a steady stream of changes can't delay a refill forever
	static readonly backstop = 1000 * 60 * 5;

	private debounceAt: number = null;
	private backstopAt: number = null;

	constructor(
		private database: DbContext
	) {
		super();
	}

	// call whenever a property, street, square or water body change is suspected - this is a pure
	// wake-up signal, the task figures out on its own (next time it runs) exactly what's dirty. the
	// same call also covers the very first run after the migration (nothing has an `active_fill` yet,
	// so everything looks dirty) and catching up on anything that changed while the server was down
	poke() {
		const now = Date.now();
		const wasIdle = this.debounceAt == null;

		this.debounceAt = now + FillerTask.debounce;
		this.backstopAt ??= now + FillerTask.backstop;

		this.nextRunAt = Math.min(this.nextRunAt, this.debounceAt, this.backstopAt);
		this.scheduler?.notify();

		// `Task.log` (not `this.logger.log`) - this runs on the main thread, not in the dispatched
		// worker, so it has to go through the scheduler's own log buffer to show up on /queue at all
		this.log(
			wasIdle ? 'poked, was idle' : 'poked again, debounce pushed back',
			`- due ${new Date(this.nextRunAt).toLocaleTimeString()}`,
			`(backstop ${new Date(this.backstopAt).toLocaleTimeString()})`
		);
	}

	async run() {
		this.debounceAt = null;
		this.backstopAt = null;

		const start = Date.now();
		this.log('run starting');

		await WorkerDispatch.dispatch(FillerWorkerHandle);

		this.log(`run finished in ${(Date.now() - start).toLocaleString()}ms`);

		// idle until the next `poke`
		return Infinity;
	}
}

export class FillerWorkerHandle extends WorkerHandle {
	static async dispatch(logger: Logger, database: DbContext) {
		// squares outrank everything, then streets, then water - each pass only ever looks at its own
		// tier plus properties plus strictly-higher tiers, so dirtiness only ever flows this direction
		// and three ordered passes are guaranteed to reach a fixed point
		const squareChanges = await runSquarePass(database, logger);
		const streetChanges = await runStreetPass(database, logger, squareChanges);

		await runWaterPass(database, logger, [...squareChanges, ...streetChanges]);
	}
}
