import { Logger } from "@acryps/log";
import { BoundingBox, blockShapes, boundsOfShape, expandCandidates, fetchPropertyObstacles, isDirty, samePlots, toPlots } from ".";
import { PackedPoint, Point } from "../../../interface/point";
import { DbContext, FilledWaterBody, FilledWaterBodyPlot, WaterBody, WaterBodyArea } from "../../managed/database";
import { fetchActiveSquareShapes } from "./square";
import { fetchActiveStreetShapes } from "./street";

type WaterBodyItem = {
	waterBody: WaterBody,
	areas: WaterBodyArea[],
	reach: BoundingBox,
	activeFillCreated: Date | null,
	ownChanged: boolean
};

const label = (waterBody: WaterBody) => waterBody.name ?? waterBody.id;

// water loses to both squares and streets - obstacles here are properties + the current square layer
// + the current street layer. water bodies don't have a `deactivated` flag (only their areas do), so
// there's no removal/tombstone step here - an area being archived is just a normal "own change"
export async function runWaterPass(database: DbContext, logger: Logger, higherTierChanges: BoundingBox[]): Promise<BoundingBox[]> {
	const start = Date.now();

	logger.log('water bodies: starting fetch');

	const waterBodies = await database.waterBody.toArray();
	const properties = await fetchPropertyObstacles(database, logger);

	logger.log(`water bodies: fetched ${waterBodies.length}, ${properties.length} properties, ${higherTierChanges.length} change area(s) from squares+streets, starting staleness check`);

	const itemsStart = Date.now();
	const items: WaterBodyItem[] = [];

	for (let waterBody of waterBodies) {
		const itemStart = Date.now();

		const areas = await waterBody.areas.toArray();
		const activeFill = waterBody.activeFillId ? await waterBody.activeFill.fetch() : null;

		const itemTime = Date.now() - itemStart;

		if (itemTime > 200) {
			logger.log(`! water body ${label(waterBody)}: staleness lookup took ${itemTime}ms`);
		}

		// reach covers every area, even just-archived ones - an area that was just removed still
		// needs to be considered "this body's territory" for one more pass, so neighbors reconsider it
		const reach = areas
			.map(area => boundsOfShape(Point.unpack(area.shape)))
			.reduce((a, b) => a ? unionBounds(a, b) : b, null as BoundingBox);

		const ownChanged = activeFill != null && areas.some(area =>
			area.created > activeFill.created || (area.archived && area.archived > activeFill.created)
		);

		if (!reach) {
			logger.log(`water body ${label(waterBody)}: no areas, skipping`);
			continue;
		}

		items.push({ waterBody, areas, reach, activeFillCreated: activeFill?.created ?? null, ownChanged });
	}

	logger.log(`water bodies: built reach/staleness for ${items.length} items in ${Date.now() - itemsStart}ms`);

	const seeds = items.filter(item =>
		item.ownChanged || isDirty(item.reach, item.activeFillCreated, properties, higherTierChanges)
	);

	for (let item of seeds) {
		const reason = !item.activeFillCreated ? 'no fill yet' : item.ownChanged ? 'own area added/archived' : 'square, street or property changed nearby';
		logger.log(`water body ${label(item.waterBody)}: primary dirty (${reason})`);
	}

	const expandStart = Date.now();
	const candidates = expandCandidates(items, seeds, higherTierChanges);
	const pulledIn = candidates.size - seeds.length;

	logger.log(`water bodies: same-tier expansion over ${items.length} items took ${Date.now() - expandStart}ms`);

	logger.log(`water bodies: ${seeds.length} primary dirty, +${pulledIn} pulled in transitively (overlapping a dirty water body) = ${candidates.size} candidates`);

	if (!candidates.size) {
		logger.log(`water bodies: nothing dirty, done in ${Date.now() - start}ms`);
		return [];
	}

	const ranked = [...candidates].sort((a, b) => a.waterBody.name?.localeCompare(b.waterBody.name));

	logger.log(`water bodies: processing ${ranked.length} candidates in rank order: ${ranked.map(item => label(item.waterBody)).join(', ')}`);

	const obstacleStart = Date.now();

	const blocked = new Map<PackedPoint, true>();
	blockShapes(properties.filter(property => property.active).map(property => property.shape), blocked);
	blockShapes(await fetchActiveSquareShapes(database, logger), blocked);
	blockShapes(await fetchActiveStreetShapes(database, logger), blocked);

	logger.log(`water bodies: obstacle layer built in ${Date.now() - obstacleStart}ms (${blocked.size.toLocaleString()}b² blocked before any water body claims anything)`);

	const changed: BoundingBox[] = [];

	for (let { waterBody, areas, reach } of ranked) {
		const itemStart = Date.now();

		logger.log(`water body ${label(waterBody)}: starting (${areas.filter(area => !area.archived).length} active area(s))`);

		const pixels = new Map<PackedPoint, Point>();

		for (let area of areas) {
			if (area.archived) {
				continue;
			}

			for (let [packed, point] of Point.fill(Point.unpack(area.shape))) {
				if (!blocked.has(packed)) {
					pixels.set(packed, point);
				}
			}
		}

		for (let packed of pixels.keys()) {
			blocked.set(packed, true);
		}

		const filledAt = Date.now();
		logger.log(`water body ${label(waterBody)}: filled in ${filledAt - itemStart}ms (${pixels.size.toLocaleString()}b² claimed), starting outline`);

		const plots = toPlots(pixels);
		const plottedAt = Date.now();
		logger.log(`water body ${label(waterBody)}: outlined in ${plottedAt - filledAt}ms (${plots.length} plot(s)), starting current-version lookup`);

		const current = waterBody.activeFillId
			? await database.filledWaterBodyPlot.where(plot => plot.filledWaterBodyId == waterBody.activeFillId).toArray()
			: [];

		const comparedAt = Date.now();
		logger.log(`water body ${label(waterBody)}: compared in ${comparedAt - plottedAt}ms (${current.length} current plot(s))`);

		if (!samePlots(current, plots)) {
			logger.log(`water body ${label(waterBody)}: starting persist (${plots.length} plot(s))`);
			await persist(database, waterBody, plots);
			changed.push(reach);

			logger.log(`water body ${label(waterBody)}: changed - ${pixels.size.toLocaleString()}b² claimed across ${plots.length} plot(s), new version persisted`
				+ ` [fill ${filledAt - itemStart}ms, outline ${plottedAt - filledAt}ms, compare ${comparedAt - plottedAt}ms, persist ${Date.now() - comparedAt}ms]`);
		} else {
			logger.log(`water body ${label(waterBody)}: recomputed, unchanged - no new version`
				+ ` [fill ${filledAt - itemStart}ms, outline ${plottedAt - filledAt}ms, compare ${comparedAt - plottedAt}ms]`);
		}

		const itemTotal = Date.now() - itemStart;

		if (itemTotal > 1000) {
			logger.log(`! water body ${label(waterBody)}: took ${itemTotal.toLocaleString()}ms - ${areas.length} area(s), ${pixels.size.toLocaleString()}b² claimed`);
		}
	}

	logger.log(`water bodies: done in ${(Date.now() - start).toLocaleString()}ms, ${candidates.size} candidates, ${changed.length} changed`);

	return changed;
}

// current water layer, scoped to one area and paired with the owning WaterBody - used by the tile
// server, which only ever needs one tile's worth of plots, not the whole map
export async function fetchActiveWaterBodyPlots(database: DbContext, area: BoundingBox): Promise<{ item: WaterBody, shape: string }[]> {
	const waterBodies = await database.waterBody
		.where(waterBody => waterBody.activeFillId != null)
		.toArray();

	const byWaterBodyFillId = new Map(waterBodies.map(waterBody => [waterBody.activeFillId, waterBody]));
	const fillIds = [...byWaterBodyFillId.keys()];

	if (!fillIds.length) {
		return [];
	}

	const plots = await database.filledWaterBodyPlot
		.where(plot => plot.filledWaterBodyId.includedIn(fillIds))
		.where(plot => plot.maximumX >= area.minimumX)
		.where(plot => plot.minimumX <= area.maximumX)
		.where(plot => plot.maximumY >= area.minimumY)
		.where(plot => plot.minimumY <= area.maximumY)
		.toArray();

	return plots.map(plot => ({ item: byWaterBodyFillId.get(plot.filledWaterBodyId), shape: plot.shape }));
}

function unionBounds(a: BoundingBox, b: BoundingBox): BoundingBox {
	return {
		minimumX: Math.min(a.minimumX, b.minimumX),
		minimumY: Math.min(a.minimumY, b.minimumY),
		maximumX: Math.max(a.maximumX, b.maximumX),
		maximumY: Math.max(a.maximumY, b.maximumY)
	};
}

async function persist(database: DbContext, waterBody: WaterBody, plots: { shape: string, bounds: BoundingBox }[]) {
	const fill = new FilledWaterBody();
	fill.created = new Date();
	fill.waterBody = waterBody;

	await fill.create();

	await Promise.all(plots.map(plot => {
		const row = new FilledWaterBodyPlot();
		row.filledWaterBody = fill;
		row.shape = plot.shape;
		row.minimumX = plot.bounds.minimumX;
		row.minimumY = plot.bounds.minimumY;
		row.maximumX = plot.bounds.maximumX;
		row.maximumY = plot.bounds.maximumY;

		return row.create();
	}));

	waterBody.activeFill = fill;
	await waterBody.update();
}
