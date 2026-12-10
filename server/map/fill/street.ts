import { Logger } from "@acryps/log";
import { BoundingBox, blockShapes, boundsOfShape, expandCandidates, fetchPropertyObstacles, isDirty, samePlots, toPlots } from ".";
import { PackedPoint, Point } from "../../../interface/point";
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
const heapUsed = () => `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024).toLocaleString()}mb`;

// streets outrank water, but lose to squares - obstacles here are properties + the current square layer
export async function runStreetPass(database: DbContext, logger: Logger, higherTierChanges: BoundingBox[]): Promise<BoundingBox[]> {
	const start = Date.now();

	logger.log('streets: starting, fetching archived-but-not-tombstoned streets');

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

		logger.log(`street ${label(street)}: archived, tombstoning its fill`);

		street.activeFill = null;
		await street.update();
	}

	logger.log('streets: starting fetch of active streets');

	const streets = await database.street
		.where(street => street.deactivated == null)
		.include(street => street.activeRoute)
		.include(street => street.activeFill)
		.toArray();

	const properties = await fetchPropertyObstacles(database, logger);

	logger.log(`streets: fetched ${streets.length} active, ${properties.length} properties, ${removed.length} just-archived, ${higherTierChanges.length} change area(s) from squares, starting staleness check`);

	const itemsStart = Date.now();
	const items: StreetItem[] = [];

	for (let street of streets) {
		const itemStart = Date.now();

		const route = await street.activeRoute.fetch();
		const activeFill = street.activeFillId ? await street.activeFill.fetch() : null;

		const itemTime = Date.now() - itemStart;

		if (itemTime > 200) {
			logger.log(`! street ${label(street)}: staleness lookup took ${itemTime}ms`);
		}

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

	logger.log(`streets: built reach/staleness for ${items.length} items in ${Date.now() - itemsStart}ms`);

	const externalChanges = [...removalChanges, ...higherTierChanges];

	const seeds = items.filter(item =>
		item.ownChanged || isDirty(item.reach, item.activeFillCreated, properties, higherTierChanges)
	);

	for (let item of seeds) {
		const reason = !item.activeFillCreated ? 'no fill yet' : item.ownChanged ? 'own route/width changed' : 'square or property changed nearby';
		logger.log(`street ${label(item.street)}: primary dirty (${reason})`);
	}

	const expandStart = Date.now();
	const candidates = expandCandidates(items, seeds, externalChanges);
	const pulledIn = candidates.size - seeds.length;

	logger.log(`streets: same-tier expansion over ${items.length} items took ${Date.now() - expandStart}ms`);

	logger.log(`streets: ${seeds.length} primary dirty, +${pulledIn} pulled in transitively (overlapping a dirty street) = ${candidates.size} candidates`);

	if (!candidates.size) {
		logger.log(`streets: nothing dirty, done in ${Date.now() - start}ms`);
		return externalChanges;
	}

	const ranked = [...candidates].sort((a, b) => rank(a.street, b.street));

	logger.log(`streets: processing ${ranked.length} candidates in rank order: ${ranked.map(item => label(item.street)).join(', ')}`);

	const obstacleStart = Date.now();

	const blocked = new Map<PackedPoint, true>();
	blockShapes(properties.filter(property => property.active).map(property => property.shape), blocked);
	blockShapes(await fetchActiveSquareShapes(database, logger), blocked);

	logger.log(`streets: obstacle layer built in ${Date.now() - obstacleStart}ms (${blocked.size.toLocaleString()}b² blocked before any street claims anything)`);

	// kept separate from `blocked` per street so every street gets credit for what it actually claims
	// across all of its own growth passes, independent of processing order within a pass
	const pixelsByStreet = new Map<Street, Map<PackedPoint, Point>>();

	for (let { street } of ranked) {
		pixelsByStreet.set(street, new Map());
	}

	for (let multiplier of growthPasses) {
		const passStart = Date.now();
		logger.log(`streets: growth pass x${multiplier}, heap ${heapUsed()}`);

		for (let { street, path } of ranked) {
			const itemStart = Date.now();

			const baseWidth = street.size;
			const width = baseWidth * multiplier;
			const pixels = pixelsByStreet.get(street);

			logger.log(`street ${label(street)} x${multiplier}: starting (width=${width}, ${path.length.toLocaleString()} vertices, ${blocked.size.toLocaleString()}b² already blocked)`);

			let assigned = 0;

			buffer(path, width, (packed, point) => {
				if (!blocked.has(packed)) {
					blocked.set(packed, true);
					pixels.set(packed, point);
					assigned++;
				}
			}, baseWidth);

			const itemTime = Date.now() - itemStart;

			logger.log(`street ${label(street)} x${multiplier}: +${assigned.toLocaleString()}b² in ${itemTime}ms (width=${width}, ${path.length.toLocaleString()} vertices, ${pixels.size.toLocaleString()}b² total so far)`);

			if (itemTime > 1000) {
				logger.log(`! street ${label(street)} x${multiplier}: took ${itemTime.toLocaleString()}ms - width=${width}, ${path.length.toLocaleString()} vertices, this is probably your slow one`);
			}
		}

		logger.log(`streets: growth pass x${multiplier} done in ${(Date.now() - passStart).toLocaleString()}ms`);
	}

	const changed: BoundingBox[] = [];

	for (let { street, reach } of ranked) {
		const itemStart = Date.now();
		const pixels = pixelsByStreet.get(street);

		logger.log(`street ${label(street)}: starting outline (${pixels.size.toLocaleString()}b² claimed)`);

		const plots = toPlots(pixels);
		const plottedAt = Date.now();
		logger.log(`street ${label(street)}: outlined in ${plottedAt - itemStart}ms (${plots.length} plot(s)), starting current-version lookup`);

		const current = street.activeFillId
			? await database.filledStreetPlot.where(plot => plot.filledStreetId == street.activeFillId).toArray()
			: [];

		const comparedAt = Date.now();
		logger.log(`street ${label(street)}: compared in ${comparedAt - plottedAt}ms (${current.length} current plot(s))`);

		if (!samePlots(current, plots)) {
			logger.log(`street ${label(street)}: starting persist (${plots.length} plot(s))`);
			await persist(database, street, plots);
			changed.push(reach);

			logger.log(`street ${label(street)}: changed - ${pixels.size.toLocaleString()}b² claimed across ${plots.length} plot(s), new version persisted`
				+ ` [outline ${plottedAt - itemStart}ms, compare ${comparedAt - plottedAt}ms, persist ${Date.now() - comparedAt}ms]`);
		} else {
			logger.log(`street ${label(street)}: recomputed, unchanged - no new version [outline ${plottedAt - itemStart}ms, compare ${comparedAt - plottedAt}ms]`);
		}

		const itemTotal = Date.now() - itemStart;

		if (itemTotal > 1000) {
			logger.log(`! street ${label(street)}: outline/persist took ${itemTotal.toLocaleString()}ms for ${pixels.size.toLocaleString()}b² across ${plots.length} plot(s)`);
		}
	}

	logger.log(`streets: done in ${(Date.now() - start).toLocaleString()}ms, ${candidates.size} candidates, ${changed.length} changed, heap ${heapUsed()}`);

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

// rasterizes a buffered line (every pixel within `width / 2` of the polyline) directly via scanline
// fill of each segment's own rectangle. a square is also stamped on every vertex, at `capWidth`
// (defaulting to the full `width`) rather than always `width`, so corners aren't left with a thin
// notch where two segment rectangles meet - that gap is always small and never needs to grow past
// the base width, even while `width` itself is multiplied up for the wider growth passes
function buffer(shape: Point[], width: number, onPixel: (packed: PackedPoint, point: Point) => void, capWidth = width) {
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

// the current street layer, as plain shapes - used by water as a higher-priority obstacle. read
// straight from the just-committed `active_fill` rows, never recomputed
export async function fetchActiveStreetShapes(database: DbContext, logger?: Logger): Promise<string[]> {
	const start = Date.now();

	const streets = await database.street
		.where(street => street.deactivated == null)
		.where(street => street.activeFillId != null)
		.toArray();

	const fillIds = streets.map(street => street.activeFillId);

	if (!fillIds.length) {
		logger?.log(`street layer: 0 active streets, nothing to block`);
		return [];
	}

	const plots = await database.filledStreetPlot.where(plot => plot.filledStreetId.includedIn(fillIds)).toArray();

	logger?.log(`street layer: ${streets.length} active streets, ${plots.length} plots fetched in ${Date.now() - start}ms`);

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
		.where(plot => plot.maximumX >= area.minimumX)
		.where(plot => plot.minimumX <= area.maximumX)
		.where(plot => plot.maximumY >= area.minimumY)
		.where(plot => plot.minimumY <= area.maximumY)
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
