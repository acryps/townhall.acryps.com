import { Logger } from "@acryps/log";
import { BoundingBox, blockShapes, boundsOfShape, closePockets, expandCandidates, fetchPropertyObstacles, isDirty, samePlots, toPlots } from ".";
import { PackedPoint, Point } from "../../../interface/point";
import { calculateDanwinstonShapePath } from "../../../interface/line";
import { DbContext, FilledStreet, FilledStreetPlot, Street } from "../../managed/database";
import { fetchActiveSquareShapes } from "./square";

// a single full-width pass over every street (sorted densest/widest first) lets the first streets
// processed swallow all the space around thinner/lower priority ones before they get a turn, so
// those end up suffocated - almost nothing assigned. instead, every street first claims only its
// own width (pass 1), then subsequent passes let streets claim additional surrounding space (still
// by priority) at doubling distances, capped at 8x the width so this can't run away
const growthPasses = [1, 2, 4];
const maxGrowth = growthPasses[growthPasses.length - 1];

type StreetItem = {
	street: Street,
	path: Point[],
	reach: BoundingBox,
	activeFillCreated: Date | null,
	ownChanged: boolean
};

const label = (street: Street) => street.name ?? street.id;

// streets outrank water, but lose to squares - obstacles here are properties + the current square layer
export async function runStreetPass(database: DbContext, logger: Logger, higherTierChanges: BoundingBox[]): Promise<BoundingBox[]> {
	// a street that was archived still has an `active_fill` pointing at the area it used to claim -
	// free that area for everyone else (and stop tracking it) before looking at what's still active
	const removed = await database.street
		.where(street => street.deactivated != null)
		.where(street => street.activeFillId != null)
		.include(street => street.activeRoute)
		.toArray();

	const removalChanges: BoundingBox[] = [];

	for (let street of removed) {
		const route = await street.activeRoute.fetch();
		removalChanges.push(boundsOfShape(Point.unpack(route.path), street.size * maxGrowth / 2));

		street.activeFill = null;
		await street.update();
	}

	const streets = await database.street
		.where(street => street.deactivated == null)
		.include(street => street.activeRoute)
		.include(street => street.activeFill)
		.toArray();

	const properties = await fetchPropertyObstacles(database);

	const items: StreetItem[] = [];

	for (let street of streets) {
		const route = await street.activeRoute.fetch();
		const activeFill = street.activeFillId ? await street.activeFill.fetch() : null;

		const path = Point.unpack(route.path);
		const reach = boundsOfShape(path, street.size * maxGrowth / 2);

		// `setWidth` changes `street.size` without creating a new route version, so `updated` is the
		// only signal for that case - `route.created`/`deactivated` cover everything else
		const ownChanged = activeFill != null && (
			route.created > activeFill.created ||
			(street.updated && street.updated > activeFill.created)
		);

		items.push({ street, path, reach, activeFillCreated: activeFill?.created ?? null, ownChanged });
	}

	const externalChanges = [...removalChanges, ...higherTierChanges];

	const seeds = items.filter(item =>
		item.ownChanged || isDirty(item.reach, item.activeFillCreated, properties, higherTierChanges)
	);

	const candidates = expandCandidates(items, seeds, externalChanges);

	if (!candidates.size) {
		return externalChanges;
	}

	const ranked = [...candidates].sort((a, b) => rank(a.street, b.street));

	const blocked = new Map<PackedPoint, true>();
	// `closeGaps: false` - the expansion below has its own "don't cut corners" rule, which blocks a
	// diagonal slip-through without padding the obstacle at all (see `blockShapes` for why stacking
	// both was the cause of streets stopping one short of a diagonal wall)
	blockShapes(properties.filter(property => property.active).map(property => property.shape), blocked, false);
	blockShapes(await fetchActiveSquareShapes(database), blocked, false);

	// kept separate from `blocked` per street so every street gets credit for what it actually claims,
	// and so its own prior pass can be un-claimed before it re-expands (see below)
	const pixelsByStreet = new Map<Street, Map<PackedPoint, Point>>();

	for (let { street } of ranked) {
		pixelsByStreet.set(street, new Map());
	}

	for (let multiplier of growthPasses) {
		for (let { street, path } of ranked) {
			const radius = (street.size * multiplier) / 2;

			// a wider pass is not a continuation of the narrower one - it has to recompute from the
			// route out to the new radius from scratch, or it would stay stuck wherever the previous,
			// smaller radius happened to stop. un-claiming its own prior claim first means it can't
			// block its own re-expansion, while everything else (properties, squares, other streets
			// already placed this pass) still can
			for (let packed of pixelsByStreet.get(street).keys()) {
				blocked.delete(packed);
			}

			const claimed = expandFromRoute(calculateDanwinstonShapePath(path, false), radius, blocked);
			closePockets(claimed, blocked);

			for (let packed of claimed.keys()) {
				blocked.set(packed, true);
			}

			pixelsByStreet.set(street, claimed);
		}
	}

	const changed: BoundingBox[] = [];

	for (let { street, reach } of ranked) {
		const pixels = pixelsByStreet.get(street);
		const plots = toPlots(pixels);

		const current = street.activeFillId
			? await database.filledStreetPlot.where(plot => plot.filledStreetId == street.activeFillId).toArray()
			: [];

		if (!samePlots(current, plots)) {
			await persist(database, street, plots);
			changed.push(reach);
		}

		logger.log(`street ${label(street)}: ${pixels.size.toLocaleString()}b²`);
	}

	return [...externalChanges, ...changed];
}

// priority order used both to sort streets within a pass, and to break ties between streets - the
// street size + name, exactly as requested: bigger streets claim space before smaller ones, ties
// broken alphabetically so ordering (and therefore the result) is stable between runs
function rank(a: Street, b: Street) {
	if (a.size == b.size) {
		return a.name?.localeCompare(b.name);
	}

	return b.size - a.size;
}

// 8-directional step costs, all equal - a diagonal step counts the same as an orthogonal one, so the
// expansion reaches exactly `radius` steps out in every direction uniformly (a square/diamond-ish
// footprint, same as the brush this replaced). weighting diagonal steps as √2 (a true Euclidean
// circle) was tried first, but a circle's radius inherently reaches less far at 45° than along the
// axes - that's what was cutting the diagonal corners of an intersection short
const steps = [
	{ dx: 1, dy: 0, cost: 1 }, { dx: -1, dy: 0, cost: 1 },
	{ dx: 0, dy: 1, cost: 1 }, { dx: 0, dy: -1, cost: 1 },
	{ dx: 1, dy: 1, cost: 1 }, { dx: 1, dy: -1, cost: 1 },
	{ dx: -1, dy: 1, cost: 1 }, { dx: -1, dy: -1, cost: 1 }
];

// expands outward from every point on the route simultaneously, stopping at an obstacle or once
// `radius` is reached - a point on the map is picked, it grows in every direction until it either
// hits something in `blocked` or runs out of radius, exactly like water filling a basin bounded by
// walls, not a geometric buffer around the line. this degenerates to plain multi-source BFS now that
// every step costs the same, but is still written as a (trivial) Dijkstra so a future change back to
// weighted costs doesn't need restructuring
function expandFromRoute(seeds: Point[], radius: number, blocked: Map<PackedPoint, true>): Map<PackedPoint, Point> {
	const distance = new Map<PackedPoint, number>();
	const claimed = new Map<PackedPoint, Point>();
	const heap = new MinHeap<{ point: Point, distance: number }>((a, b) => a.distance - b.distance);

	for (let seed of seeds) {
		const packed = seed.pack();

		if (blocked.has(packed) || distance.has(packed)) {
			continue;
		}

		distance.set(packed, 0);
		heap.push({ point: seed, distance: 0 });
	}

	while (heap.size) {
		const current = heap.pop();
		const packed = current.point.pack();

		// a point can be queued more than once (cheaper path found later) - skip stale entries
		if (current.distance > distance.get(packed)) {
			continue;
		}

		claimed.set(packed, current.point);

		for (let step of steps) {
			const next = current.point.copy(step.dx, step.dy);
			const nextPacked = next.pack();

			if (blocked.has(nextPacked)) {
				continue;
			}

			// don't cut corners: a diagonal move is only allowed if at least one of the two cells
			// flanking it is open. a 1-pixel-wide diagonal wall only ever touches itself corner-to-
			// corner on this grid, so without this check, the expansion could squeeze through that
			// corner gap even though neither of the two cells it's moving between is itself blocked -
			// exactly the diagonal-plot leak reported earlier. this is the standard fix for it (used
			// throughout grid pathfinding), and unlike padding the wall itself, it doesn't eat into
			// the claimed area on the correct side at all
			if (step.dx !== 0 && step.dy !== 0) {
				const flankA = current.point.copy(step.dx, 0).pack();
				const flankB = current.point.copy(0, step.dy).pack();

				if (blocked.has(flankA) && blocked.has(flankB)) {
					continue;
				}
			}

			const nextDistance = current.distance + step.cost;

			if (nextDistance > radius) {
				continue;
			}

			if (!distance.has(nextPacked) || nextDistance < distance.get(nextPacked)) {
				distance.set(nextPacked, nextDistance);
				heap.push({ point: next, distance: nextDistance });
			}
		}
	}

	return claimed;
}

// minimal binary min-heap - no reuse elsewhere yet, kept local
class MinHeap<T> {
	private items: T[] = [];

	constructor(private isLess: (a: T, b: T) => number) {}

	get size() {
		return this.items.length;
	}

	push(item: T) {
		this.items.push(item);
		let index = this.items.length - 1;

		while (index > 0) {
			const parent = (index - 1) >> 1;

			if (this.isLess(this.items[index], this.items[parent]) >= 0) {
				break;
			}

			[this.items[index], this.items[parent]] = [this.items[parent], this.items[index]];
			index = parent;
		}
	}

	pop(): T {
		const top = this.items[0];
		const last = this.items.pop();

		if (this.items.length) {
			this.items[0] = last;
			let index = 0;

			while (true) {
				const left = index * 2 + 1;
				const right = index * 2 + 2;
				let smallest = index;

				if (left < this.items.length && this.isLess(this.items[left], this.items[smallest]) < 0) {
					smallest = left;
				}

				if (right < this.items.length && this.isLess(this.items[right], this.items[smallest]) < 0) {
					smallest = right;
				}

				if (smallest === index) {
					break;
				}

				[this.items[index], this.items[smallest]] = [this.items[smallest], this.items[index]];
				index = smallest;
			}
		}

		return top;
	}
}

// the current street layer, as plain shapes - used by water as a higher-priority obstacle. read
// straight from the just-committed `active_fill` rows, never recomputed
export async function fetchActiveStreetShapes(database: DbContext): Promise<string[]> {
	const streets = await database.street
		.where(street => street.deactivated == null)
		.where(street => street.activeFillId != null)
		.toArray();

	const fillIds = streets.map(street => street.activeFillId);

	if (!fillIds.length) {
		return [];
	}

	const plots = await database.filledStreetPlot.where(plot => plot.filledStreetId.includedIn(fillIds)).toArray();

	return plots.map(plot => plot.shape);
}

// same current street layer, but scoped to one area and paired with the owning Street - used by the
// tile server, which only ever needs one tile's worth of plots, not the whole map
export async function fetchActiveStreetPlots(database: DbContext, area: BoundingBox): Promise<{ item: Street, shape: string }[]> {
	const streets = await database.street
		.where(street => street.deactivated == null)
		.where(street => street.activeFillId != null)
		.toArray();

	const byStreetFillId = new Map(streets.map(street => [street.activeFillId, street]));
	const fillIds = [...byStreetFillId.keys()];

	if (!fillIds.length) {
		return [];
	}

	const plots = await database.filledStreetPlot
		.where(plot => plot.filledStreetId.includedIn(fillIds))
		.where(plot => plot.maximumX.valueOf() >= area.minimumX)
		.where(plot => plot.minimumX.valueOf() <= area.maximumX)
		.where(plot => plot.maximumY.valueOf() >= area.minimumY)
		.where(plot => plot.minimumY.valueOf() <= area.maximumY)
		.toArray();

	return plots.map(plot => ({ item: byStreetFillId.get(plot.filledStreetId), shape: plot.shape }));
}

async function persist(database: DbContext, street: Street, plots: { shape: string, bounds: BoundingBox }[]) {
	const fill = new FilledStreet();
	fill.created = new Date();
	fill.street = street;

	await fill.create();

	await Promise.all(plots.map(plot => {
		const row = new FilledStreetPlot();
		row.filledStreet = fill;
		row.shape = plot.shape;
		row.minimumX = plot.bounds.minimumX;
		row.minimumY = plot.bounds.minimumY;
		row.maximumX = plot.bounds.maximumX;
		row.maximumY = plot.bounds.maximumY;

		return row.create();
	}));

	street.activeFill = fill;
	await street.update();
}
