import { createHash } from "crypto";
import { DbContext, MapTile, MapType } from "../managed/database";
import { Canvas, CanvasRenderingContext2D, loadImage } from "skia-canvas";
import { PackedPoint, Point } from "../../interface/point";
import { mapBaseTileSize } from "../../interface/tile";
import { Logger } from "@acryps/log";
import { Task } from "../scheduler";
import { WorkerDispatch, WorkerHandle } from "../worker";

type RegionSchedule = Map<string, { region: Point, dueAt: number }>;

export class MapImporter extends Task {
	static readonly tile = mapBaseTileSize;

	static readonly debounce = 1000 * 30;

	// the server saves every 600 ticks (30s), but it might take longer
	// this makes sure that all tiles are saved at some point
	static readonly sureSaved = 1000 * 60 * 5;

	// the tile server should respond in well under this - if it doesn't, abort rather than hang the
	// fetch forever (the worker-level watchdog in `WorkerDispatch` is a backstop, not the first line)
	static readonly fetchTimeout = 1000 * 30;

	private static instance: MapImporter;

	private logger = new Logger('map-import');

	// the only urgent task in the scheduler - fresh map tiles are tied to live gameplay
	urgent = true;
	usesWorker = true;

	changedRegions: Point[] = [];

	// debounced + guaranteed-save region updates, replacing the two setTimeouts `poke` used to set directly
	private debounceSchedule: RegionSchedule = new Map();
	private backstopSchedule: RegionSchedule = new Map();

	constructor(
		private database: DbContext
	) {
		super();

		if (MapImporter.instance) {
			throw new Error('Multiple MapImporters running.');
		}

		MapImporter.instance = this;
	}

	// re-imports entire map
	async reimport() {
		const regions = await this.database.mapTile.includeTree({ id: 1, regionX: 1, regionY: 1 }).toArray();

		const imported: string[] = [];

		const station = new Point(-1, -1);
		await this.update(station);
		imported.push(station.toString());

		for (let region of regions) {
			const point = new Point(region.regionX, region.regionY);

			if (!imported.includes(point.toString())) {
				console.log(point.x, point.y);

				try {
					await this.update(point);
				} catch (error) {
					// one region failing (eg. a timed-out fetch) shouldn't abort the whole reimport -
					// log it and move on, the region can be picked up again on the next reimport/integrity check
					this.logger.error(`reimport: region ${point.x} ${point.y} failed`, error);
				}

				imported.push(point.toString());
			}
		}
	}

	// call when a change is suspected at the location
	static poke(point: Point) {
		const region = new Point(point.x / MapImporter.tile, point.y / MapImporter.tile).floor();

		if (!MapImporter.instance.changedRegions.find(peer => peer.x == region.x && peer.y == region.y)) {
			MapImporter.instance.changedRegions.push(region);

			const key = region.toString();
			const now = Date.now();

			MapImporter.instance.debounceSchedule.set(key, { region, dueAt: now + MapImporter.debounce });
			MapImporter.instance.backstopSchedule.set(key, { region, dueAt: now + MapImporter.sureSaved });

			// wake the scheduler early so the debounce fires close to on-time instead of waiting for its next unrelated check
			MapImporter.instance.scheduler?.notify();
		}
	}

	async run() {
		const now = Date.now();
		let soonest = Infinity;

		for (let [key, entry] of this.debounceSchedule) {
			if (entry.dueAt > now) {
				soonest = Math.min(soonest, entry.dueAt - now);
				continue;
			}

			this.debounceSchedule.delete(key);

			const index = this.changedRegions.findIndex(peer => peer.x == entry.region.x && peer.y == entry.region.y);

			if (index >= 0) {
				this.changedRegions.splice(index, 1);
			}

			try {
				await this.dispatchUpdate(entry.region);
			} catch (error) {
				// a failed region (eg. a timed-out fetch or a watchdog-killed worker) shouldn't stop the rest
				// of this tick's regions from being processed - the backstop schedule still has this region
				// queued separately, so it'll get retried within `sureSaved` even if that's its only remaining entry
				this.logger.error(`debounced update for region ${entry.region.x} ${entry.region.y} failed`, error);
			}
		}

		for (let [key, entry] of this.backstopSchedule) {
			if (entry.dueAt > now) {
				soonest = Math.min(soonest, entry.dueAt - now);
				continue;
			}

			this.backstopSchedule.delete(key);

			try {
				await this.dispatchUpdate(entry.region);
			} catch (error) {
				this.logger.error(`backstop update for region ${entry.region.x} ${entry.region.y} failed`, error);
			}
		}

		return Number.isFinite(soonest) ? soonest : 1000 * 60;
	}

	// computes the heavy canvas fetch/decode/diff work on a worker thread - see `MapImportWorkerHandle`
	private async dispatchUpdate(region: Point) {
		await WorkerDispatch.dispatch(MapImportWorkerHandle, { x: region.x, y: region.y });
	}

	async update(region: Point) {
		const logger = this.logger.task(`update region ${region.x} ${region.y}`);

		for (let type of [MapType.overworld, MapType.night]) {
			logger.log(`fetch ${type}`);

			const source = Buffer.from(
				await fetch(`http://minecraft.acryps.com:9994/${type == MapType.overworld ? 'day' : 'night'}/${region.x}/${region.y}`, {
					signal: AbortSignal.timeout(MapImporter.fetchTimeout)
				})
					.then(response => response.arrayBuffer())
			);

			logger.log(`fetch ${type}`);
			const tile = await loadImage(source);

			const canvas = new Canvas(MapImporter.tile, MapImporter.tile);
			const context = canvas.getContext('2d');
			context.drawImage(tile, 0, 0);

			const image = await canvas.toBuffer('png');
			const hash = createHash('sha1').update(image).digest('base64');

			logger.log(`hashed ${hash}`);

			if (await this.database.mapTile.where(tile => tile.hash.valueOf() == hash).count() == 0) {
				const entry = new MapTile();
				entry.image = image;
				entry.regionX = region.x;
				entry.regionY = region.y;
				entry.captured = new Date();
				entry.hash = hash;
				entry.complete = !this.hasHoles(context);
				entry.type = type;

				await entry.create();

				if (entry.complete) {
					const last = await this.database.mapTile
						.where(tile => tile.regionX == entry.regionX)
						.where(tile => tile.regionY == entry.regionY)
						.where(tile => tile.type == type)
						.where(tile => tile.captured.isBefore(entry.captured))
						.where(tile => tile.complete == true)
						.orderByDescending(tile => tile.captured)
						.first();

					if (last) {
						const changes = await this.findChangedBlocks(last, entry);
						logger.log(`changed ${changes.length} blocks from ${last.id} to ${entry.id}`);

						entry.changedBlocks = Point.pack(changes);
						await entry.update();
					}
				}

				logger.finish(`changed, ${entry.complete ? 'complete' : 'has holes'}`);
			} else {
				// unchanged - bump this region's current entry so it counts as freshly verified. without this,
				// a tile that never changes would stay the globally oldest capture forever, and MapIntegrityCheck
				// (which always re-polls whichever region is oldest) would get stuck rechecking only this one
				const current = await this.database.mapTile
					.where(tile => tile.regionX == region.x)
					.where(tile => tile.regionY == region.y)
					.where(tile => tile.type == type)
					.orderByDescending(tile => tile.captured)
					.first();

				if (current) {
					current.captured = new Date();
					await current.update();
				}

				logger.finish('unchanged');
			}
		}
	}

	async findChangedBlocks(old: MapTile, updated: MapTile) {
		const canvas = new Canvas(mapBaseTileSize, mapBaseTileSize);
		const context = canvas.getContext('2d');

		context.drawImage(await loadImage(old.image), 0, 0);
		const oldPixels = [...context.getImageData(0, 0, mapBaseTileSize, mapBaseTileSize).data];

		context.clearRect(0, 0, mapBaseTileSize, mapBaseTileSize);
		context.drawImage(await loadImage(updated.image), 0, 0);
		const updatedPixels = [...context.getImageData(0, 0, mapBaseTileSize, mapBaseTileSize).data];

		const changes: Point[] = [];

		for (let x = 0; x < mapBaseTileSize; x++) {
			for (let y = 0; y < mapBaseTileSize; y++) {
				const offset = ((y * mapBaseTileSize) + x) * 4;

				if (
					(oldPixels[offset] != updatedPixels[offset]) ||
					(oldPixels[offset + 1] != updatedPixels[offset + 1]) ||
					(oldPixels[offset + 2] != updatedPixels[offset + 2])
				) {
					changes.push(new Point(x + old.regionX * mapBaseTileSize, y + old.regionY * mapBaseTileSize));
				}
			}
		}

		return changes;
	}

	private hasHoles(context: CanvasRenderingContext2D) {
		const imageData = context.getImageData(0, 0, MapImporter.tile, MapImporter.tile);

		for (let index = 0; index < imageData.data.length; index += 4 * 64) {
			if (imageData.data[index + 3] == 0) {
				return true;
			}
		}

		return false;
	}
}

// runs the heavy canvas fetch/decode/diff work for one region on a worker thread - see `MapImporter.dispatchUpdate`
export class MapImportWorkerHandle extends WorkerHandle {
	static async dispatch(logger: Logger, database: DbContext, context: { x: number, y: number }) {
		await new MapImporter(database).update(new Point(context.x, context.y));
	}
}

// `MapImporter` only refreshes regions that get `poke()`d by live gameplay, so a region nobody visits
// never gets re-fetched - if its stored tile ever corrupts (bad decode, truncated fetch, ...) nothing
// would notice. this continuously re-verifies the map in the background: every tick it re-checks
// whichever region has gone longest without a confirmed-fresh capture, which also means every region
// eventually gets its turn, not just the single stalest one (see the "unchanged" branch in `update()`)
export class MapIntegrityCheck extends Task {
	static readonly interval = 1000 * 60 * 5;

	usesWorker = true;

	constructor(
		private database: DbContext
	) {
		super();
	}

	async run() {
		const region = await this.findOldestRegion();

		if (region) {
			await WorkerDispatch.dispatch(MapImportWorkerHandle, { x: region.x, y: region.y });
		}

		return MapIntegrityCheck.interval;
	}

	private async findOldestRegion() {
		// metadata only - loading `image` for every row here would be very expensive
		const tiles = await this.database.mapTile.includeTree({ regionX: 1, regionY: 1, captured: 1 }).toArray();

		const lastVerified = new Map<string, { region: Point, captured: Date }>();

		for (let tile of tiles) {
			const key = [tile.regionX, tile.regionY].join();
			const current = lastVerified.get(key);

			if (!current || +tile.captured > +current.captured) {
				lastVerified.set(key, { region: new Point(tile.regionX, tile.regionY), captured: tile.captured });
			}
		}

		let oldest: { region: Point, captured: Date };

		for (let entry of lastVerified.values()) {
			if (!oldest || +entry.captured < +oldest.captured) {
				oldest = entry;
			}
		}

		return oldest?.region;
	}
}
