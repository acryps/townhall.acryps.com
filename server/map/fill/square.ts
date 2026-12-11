import { Logger } from "@acryps/log";
import { BoundingBox, blockShapes, boundsOfShape, closePockets, expandCandidates, fetchPropertyObstacles, isDirty, samePlots, toPlots } from ".";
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

		square.activeFill = null;
		await square.update();
	}

	const squares = await database.square
		.where(square => square.deactivated == null)
		.include(square => square.activeBoundary)
		.include(square => square.activeFill)
		.toArray();

	const properties = await fetchPropertyObstacles(database);

	const items: SquareItem[] = [];

	for (let square of squares) {
		const boundary = await square.activeBoundary.fetch();
		const activeFill = square.activeFillId ? await square.activeFill.fetch() : null;

		items.push({
			square,
			shape: boundary.shape,
			reach: boundsOfShape(Point.unpack(boundary.shape)),
			activeFillCreated: activeFill?.created ?? null,
			ownChanged: activeFill != null && boundary.created > activeFill.created
		});
	}

	const seeds = items.filter(item =>
		item.ownChanged || isDirty(item.reach, item.activeFillCreated, properties, [])
	);

	const candidates = expandCandidates(items, seeds, removalChanges);

	if (!candidates.size) {
		return removalChanges;
	}

	const ranked = [...candidates].sort((a, b) => a.square.name?.localeCompare(b.square.name));

	const blocked = new Map<PackedPoint, true>();
	blockShapes(properties.filter(property => property.active).map(property => property.shape), blocked);

	const changed: BoundingBox[] = [];

	for (let { square, shape, reach } of ranked) {
		const filled = Point.fill(Point.unpack(shape));
		const pixels = new Map<PackedPoint, Point>();

		for (let [packed, point] of filled) {
			if (!blocked.has(packed)) {
				pixels.set(packed, point);
			}
		}

		closePockets(pixels, blocked);

		for (let packed of pixels.keys()) {
			blocked.set(packed, true);
		}

		const plots = toPlots(pixels);

		const current = square.activeFillId
			? await database.filledSquarePlot.where(plot => plot.filledSquareId == square.activeFillId).toArray()
			: [];

		if (!samePlots(current, plots)) {
			await persist(database, square, plots);
			changed.push(reach);
		}

		logger.log(`square ${label(square)}: ${pixels.size.toLocaleString()}b²`);
	}

	return [...removalChanges, ...changed];
}

// the current square layer, as plain shapes - used by street/water as a higher-priority obstacle.
// read straight from the just-committed `active_fill` rows, never recomputed
export async function fetchActiveSquareShapes(database: DbContext): Promise<string[]> {
	const squares = await database.square
		.where(square => square.deactivated == null)
		.where(square => square.activeFillId != null)
		.toArray();

	const fillIds = squares.map(square => square.activeFillId);

	if (!fillIds.length) {
		return [];
	}

	const plots = await database.filledSquarePlot.where(plot => plot.filledSquareId.includedIn(fillIds)).toArray();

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
		.where(plot => plot.maximumX.valueOf() >= area.minimumX)
		.where(plot => plot.minimumX.valueOf() <= area.maximumX)
		.where(plot => plot.maximumY.valueOf() >= area.minimumY)
		.where(plot => plot.minimumY.valueOf() <= area.maximumY)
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
