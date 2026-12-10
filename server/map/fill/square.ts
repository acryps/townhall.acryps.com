import { Logger } from "@acryps/log";
import { BoundingBox, blockShapes, boundsOfShape, expandCandidates, fetchPropertyObstacles, isDirty, samePlots, toPlots } from ".";
import { PackedPoint, Point } from "../../../interface/point";
import { DbContext, FilledSquare, FilledSquarePlot, Square } from "../../managed/database";

type SquareItem = {
	square: Square,
	shape: string,
	reach: BoundingBox,
	activeFillCreated: Date | null,
	ownChanged: boolean
};

const label = (square: Square) => square.name ?? square.id;

// squares outrank everything else - they only ever compete against properties (a hard obstacle) and
// against each other (ties broken alphabetically, exactly like before)
export async function runSquarePass(database: DbContext, logger: Logger): Promise<BoundingBox[]> {
	const start = Date.now();

	logger.log('squares: starting, fetching archived-but-not-tombstoned squares');

	// a square that was archived still has an `active_fill` pointing at the area it used to claim -
	// free that area for everyone else (and stop tracking it) before looking at what's still active
	const removed = await database.square
		.where(square => square.deactivated != null)
		.where(square => square.activeFillId != null)
		.include(square => square.activeBoundary)
		.toArray();

	const removalChanges: BoundingBox[] = [];

	for (let square of removed) {
		const boundary = await square.activeBoundary.fetch();
		removalChanges.push(boundsOfShape(Point.unpack(boundary.shape)));

		logger.log(`square ${label(square)}: archived, tombstoning its fill`);

		square.activeFill = null;
		await square.update();
	}

	logger.log('squares: starting fetch of active squares');

	const squares = await database.square
		.where(square => square.deactivated == null)
		.include(square => square.activeBoundary)
		.include(square => square.activeFill)
		.toArray();

	const properties = await fetchPropertyObstacles(database, logger);

	logger.log(`squares: fetched ${squares.length} active, ${properties.length} properties, ${removed.length} just-archived, starting staleness check`);

	const itemsStart = Date.now();
	const items: SquareItem[] = [];

	for (let square of squares) {
		const itemStart = Date.now();

		const boundary = await square.activeBoundary.fetch();
		const activeFill = square.activeFillId ? await square.activeFill.fetch() : null;

		const itemTime = Date.now() - itemStart;

		if (itemTime > 200) {
			logger.log(`! square ${label(square)}: staleness lookup took ${itemTime}ms`);
		}

		items.push({
			square,
			shape: boundary.shape,
			reach: boundsOfShape(Point.unpack(boundary.shape)),
			activeFillCreated: activeFill?.created ?? null,
			ownChanged: activeFill != null && boundary.created > activeFill.created
		});
	}

	logger.log(`squares: built reach/staleness for ${items.length} items in ${Date.now() - itemsStart}ms`);

	const seeds = items.filter(item =>
		item.ownChanged || isDirty(item.reach, item.activeFillCreated, properties, [])
	);

	for (let item of seeds) {
		logger.log(`square ${label(item.square)}: primary dirty (${!item.activeFillCreated ? 'no fill yet' : item.ownChanged ? 'own boundary changed' : 'property changed nearby'})`);
	}

	const expandStart = Date.now();
	const candidates = expandCandidates(items, seeds, removalChanges);
	const pulledIn = candidates.size - seeds.length;

	logger.log(`squares: same-tier expansion over ${items.length} items took ${Date.now() - expandStart}ms`);

	logger.log(`squares: ${seeds.length} primary dirty, +${pulledIn} pulled in transitively (overlapping a dirty square) = ${candidates.size} candidates`);

	if (!candidates.size) {
		logger.log(`squares: nothing dirty, done in ${Date.now() - start}ms`);
		return removalChanges;
	}

	const ranked = [...candidates].sort((a, b) => a.square.name?.localeCompare(b.square.name));

	const blocked = new Map<PackedPoint, true>();
	blockShapes(properties.filter(property => property.active).map(property => property.shape), blocked);

	logger.log(`squares: processing ${ranked.length} candidates in rank order: ${ranked.map(item => label(item.square)).join(', ')}`);

	const changed: BoundingBox[] = [];

	for (let { square, shape, reach } of ranked) {
		const itemStart = Date.now();

		logger.log(`square ${label(square)}: starting`);

		const filled = Point.fill(Point.unpack(shape));
		const pixels = new Map<PackedPoint, Point>();

		for (let [packed, point] of filled) {
			if (!blocked.has(packed)) {
				pixels.set(packed, point);
				blocked.set(packed, true);
			}
		}

		const filledAt = Date.now();
		logger.log(`square ${label(square)}: filled in ${filledAt - itemStart}ms (${filled.size.toLocaleString()}b² wanted, ${pixels.size.toLocaleString()}b² claimed), starting outline`);

		const plots = toPlots(pixels);

		const plottedAt = Date.now();
		logger.log(`square ${label(square)}: outlined in ${plottedAt - filledAt}ms (${plots.length} plot(s)), starting current-version lookup`);

		const current = square.activeFillId
			? await database.filledSquarePlot.where(plot => plot.filledSquareId == square.activeFillId).toArray()
			: [];

		const comparedAt = Date.now();
		logger.log(`square ${label(square)}: compared in ${comparedAt - plottedAt}ms (${current.length} current plot(s))`);

		if (!samePlots(current, plots)) {
			logger.log(`square ${label(square)}: starting persist (${plots.length} plot(s))`);
			await persist(database, square, plots);

			changed.push(reach);

			logger.log(`square ${label(square)}: changed - ${filled.size.toLocaleString()}b² wanted, ${pixels.size.toLocaleString()}b² claimed across ${plots.length} plot(s), new version persisted`
				+ ` [fill ${filledAt - itemStart}ms, outline ${plottedAt - filledAt}ms, compare ${comparedAt - plottedAt}ms, persist ${Date.now() - comparedAt}ms]`);
		} else {
			logger.log(`square ${label(square)}: recomputed, unchanged - no new version`
				+ ` [fill ${filledAt - itemStart}ms, outline ${plottedAt - filledAt}ms, compare ${comparedAt - plottedAt}ms]`);
		}

		const itemTotal = Date.now() - itemStart;

		if (itemTotal > 1000) {
			logger.log(`! square ${label(square)}: took ${itemTotal.toLocaleString()}ms - wanted shape had ${filled.size.toLocaleString()}b², claimed ${pixels.size.toLocaleString()}b²`);
		}
	}

	logger.log(`squares: done in ${(Date.now() - start).toLocaleString()}ms, ${candidates.size} candidates, ${changed.length} changed`);

	return [...removalChanges, ...changed];
}

// the current square layer, as plain shapes - used by street/water as a higher-priority obstacle.
// read straight from the just-committed `active_fill` rows, never recomputed
export async function fetchActiveSquareShapes(database: DbContext, logger?: Logger): Promise<string[]> {
	const start = Date.now();

	const squares = await database.square
		.where(square => square.deactivated == null)
		.where(square => square.activeFillId != null)
		.toArray();

	const fillIds = squares.map(square => square.activeFillId);

	if (!fillIds.length) {
		logger?.log(`square layer: 0 active squares, nothing to block`);
		return [];
	}

	const plots = await database.filledSquarePlot.where(plot => plot.filledSquareId.includedIn(fillIds)).toArray();

	logger?.log(`square layer: ${squares.length} active squares, ${plots.length} plots fetched in ${Date.now() - start}ms`);

	return plots.map(plot => plot.shape);
}

// same current square layer, but scoped to one area and paired with the owning Square - used by the
// tile server, which only ever needs one tile's worth of plots, not the whole map
export async function fetchActiveSquarePlots(database: DbContext, area: BoundingBox): Promise<{ item: Square, shape: string }[]> {
	const squares = await database.square
		.where(square => square.deactivated == null)
		.where(square => square.activeFillId != null)
		.toArray();

	const bySquareFillId = new Map(squares.map(square => [square.activeFillId, square]));
	const fillIds = [...bySquareFillId.keys()];

	if (!fillIds.length) {
		return [];
	}

	const plots = await database.filledSquarePlot
		.where(plot => plot.filledSquareId.includedIn(fillIds))
		.where(plot => plot.maximumX >= area.minimumX)
		.where(plot => plot.minimumX <= area.maximumX)
		.where(plot => plot.maximumY >= area.minimumY)
		.where(plot => plot.minimumY <= area.maximumY)
		.toArray();

	return plots.map(plot => ({ item: bySquareFillId.get(plot.filledSquareId), shape: plot.shape }));
}

async function persist(database: DbContext, square: Square, plots: { shape: string, bounds: BoundingBox }[]) {
	const fill = new FilledSquare();
	fill.created = new Date();
	fill.square = square;

	await fill.create();

	await Promise.all(plots.map(plot => {
		const row = new FilledSquarePlot();
		row.filledSquare = fill;
		row.shape = plot.shape;
		row.minimumX = plot.bounds.minimumX;
		row.minimumY = plot.bounds.minimumY;
		row.maximumX = plot.bounds.maximumX;
		row.maximumY = plot.bounds.maximumY;

		return row.create();
	}));

	square.activeFill = fill;
	await square.update();
}
