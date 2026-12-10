import { Canvas, Image, loadImage, Path2D } from "skia-canvas";
import { DbContext, MapTile, MapType, MilitaryFacility } from "../managed/database";
import { ManagedServer } from "../managed/server";
import { MapImporter } from "./import";
import { getTiles, mapBaseBigTileSize, mapBaseTileSize } from "../../interface/tile";
import { calculateDanwinstonShapePath } from "../../interface/line";
import { PackedPoint, Point } from "../../interface/point";
import { Logger } from "@acryps/log";

export class BaseTileServer {
	private logger = new Logger('base tile');

	militaryFacilityCache = {
		[MapType.overworld]: new Map<string, { image: Image, plot: Point[], top: number, left: number }>(),
		[MapType.night]: new Map<string, { image: Image, plot: Point[], top: number, left: number }>(),
	};

	blurSourceTileCache = {
		[MapType.overworld]: new Map<PackedPoint, Image>(),
		[MapType.night]: new Map<PackedPoint, Image>()
	};

	constructor(
		private app: ManagedServer,
		private database: DbContext
	) {
		this.preloadMilitaryFacilities();

		// full detail - one region per tile, 1:1
		app.app.get('/tile/base/:type/:x/:y', async (request, response) => {
			const type = request.params.type == 'day' ? MapType.overworld : MapType.night;

			const x = +request.params.x;
			const y = +request.params.y;

			const tile = await this.renderBaseTile(x, y, type, mapBaseTileSize);

			if (!tile) {
				this.logger.warn(`no tile for ${x} ${y}`);

				return response.status(404).end();
			}

			response.contentType('image/png');
			response.end(tile);
		});

		// low level of detail - stitches a `mapBaseTileGrid`x`mapBaseTileGrid` grid of regions, but
		// downsamples them onto a single `mapBaseTileSize` tile instead of exporting the full
		// `mapBaseBigTileSize` resolution - keeps the tile exactly as cheap as a regular one, so it's
		// only worth fetching once the map is zoomed out past the point where the lost detail
		// wouldn't be visible anyway (see MapComponent's level-of-detail threshold)
		app.app.get('/tile/base-lod/:type/:x/:y', async (request, response) => {
			const type = request.params.type == 'day' ? MapType.overworld : MapType.night;

			const x = +request.params.x;
			const y = +request.params.y;

			const tile = await this.renderBaseTile(x, y, type, mapBaseBigTileSize);

			if (!tile) {
				this.logger.warn(`no lod tile for ${x} ${y}`);

				return response.status(404).end();
			}

			response.contentType('image/png');
			response.end(tile);
		});

		app.app.get('/map/area/:minX/:minY/:maxX/:maxY', async (request, response) => {
			const minX = +request.params.minX;
			const minY = +request.params.minY;
			const maxX = +request.params.maxX;
			const maxY = +request.params.maxY;

			const width = maxX - minX;
			const height = maxY - minY;

			if (width <= 0 || width > 1000 || height <= 0 || height > 1000) {
				response.status(500);
				response.send(`area too big / too small / inverted (max dimension 1000)`);
			}

			const canvas = new Canvas(width, height);
			const context = canvas.getContext('2d');

			const offset = {
				x: minX % MapImporter.tile,
				y: minY % MapImporter.tile,
			}

			for (let x = Math.floor(minX / MapImporter.tile); x < Math.ceil(maxX / MapImporter.tile); x++) {
				for (let y = Math.floor(minY / MapImporter.tile); y < Math.ceil(maxY / MapImporter.tile); y++) {
					const tile = await database.mapTile
						.where(tile => tile.regionX == x)
						.where(tile => tile.regionY == y)
						.where(tile => tile.type == MapType.overworld)
						.where(tile => tile.complete == true)
						.orderByDescending(tile => tile.captured)
						.first();

					if (tile) {
						const image = await loadImage(tile.image);

						context.drawImage(
							image,
							x * MapImporter.tile - offset.x,
							y * MapImporter.tile - offset.y
						);
					}
				}
			}

			response.contentType('image/png');
			response.end(await canvas.toBuffer('png'));
		});
	}

	async preloadMilitaryFacilities() {
		this.logger.log('preloading military facilities');

		const militaryFacilities = await this.database.militaryFacility
			.include(facility => facility.property)
			.toArray();

		for (let facility of militaryFacilities) {
			const property = await facility.property.fetch();
			const activeBoundary = await property.activePlotBoundary.fetch();

			this.logger.log(`blurring ${facility.name ?? property.name ?? property.id}`);

			for (let type of [MapType.overworld, MapType.night]) {
				const blurred = await this.renderBlurredMilitaryFacility(facility, Point.unpack(activeBoundary.shape), type);
				this.militaryFacilityCache[type].set(facility.id, blurred);
			}
		}
	}

	// renders a base tile spanning `worldSize` map units (a multiple of `mapBaseTileSize`), always
	// exported at a fixed `mapBaseTileSize` pixel resolution - for `worldSize` > `mapBaseTileSize`
	// (the low level of detail tile) the underlying regions get downsampled onto that same
	// resolution instead of fetching/drawing more pixels, so the tile stays equally cheap
	async renderBaseTile(x: number, y: number, type: MapType, worldSize: number) {
		const regionsPerSide = worldSize / mapBaseTileSize;
		const scale = mapBaseTileSize / worldSize;

		const canvas = new Canvas(mapBaseTileSize, mapBaseTileSize);
		const context = canvas.getContext('2d');

		let foundAnyRegion = false;

		for (let regionOffsetX = 0; regionOffsetX < regionsPerSide; regionOffsetX++) {
			for (let regionOffsetY = 0; regionOffsetY < regionsPerSide; regionOffsetY++) {
				const regionX = x * regionsPerSide + regionOffsetX;
				const regionY = y * regionsPerSide + regionOffsetY;

				const image = await this.getTile(regionX, regionY, type);

				if (image) {
					foundAnyRegion = true;

					context.drawImage(
						image,
						regionOffsetX * mapBaseTileSize * scale,
						regionOffsetY * mapBaseTileSize * scale,
						mapBaseTileSize * scale,
						mapBaseTileSize * scale
					);
				}
			}
		}

		if (!foundAnyRegion) {
			return null;
		}

		// blur military facilities
		const militaryFacilities = await this.database.militaryFacility
			.where(facility => facility.closed == null)
			.toArray();

		for (let facility of militaryFacilities) {
			let blurred = this.militaryFacilityCache[type as any].get(facility.id);

			if (!blurred) {
				this.logger.log(`blur facility ${facility.id} for ${x} ${y}`);

				const property = await facility.property.fetch();
				const boundary = await property.activePlotBoundary.fetch();
				const plot = Point.unpack(boundary.shape);

				blurred = await this.renderBlurredMilitaryFacility(facility, plot, type);
				this.militaryFacilityCache[type as any].set(facility.id, blurred);

				// refresh every day
				setTimeout(() => this.militaryFacilityCache[type as any].delete(facility.id), 1000 * 60 * 60 * 24);
			}

			// create shape
			for (let offset of [new Point(0, 0), new Point(0, 1), new Point(1, 0), new Point(1, 1)]) {
				let path: Path2D;

				for (let point of calculateDanwinstonShapePath(blurred.plot, true)) {
					point = point.copy(-x * worldSize, -y * worldSize).scale(scale).add(offset);

					if (path) {
						path.lineTo(point.x, point.y);
					} else {
						path = new Path2D();
						path.moveTo(point.x, point.y);
					}
				}

				context.save();

				context.clip(path);
				context.drawImage(
					blurred.image,
					(blurred.left - x * worldSize) * scale,
					(blurred.top - y * worldSize) * scale,
					blurred.image.width * scale,
					blurred.image.height * scale
				);

				context.restore();
			}
		}

		return await canvas.toBuffer('png');
	}

	async getTile(regionX: number, regionY: number, type: MapType) {
		const newest = await this.database.mapTile
			.where(tile => tile.regionX == regionX)
			.where(tile => tile.regionY == regionY)
			.where(tile => tile.type == type)
			.where(tile => tile.complete == true)
			.orderByDescending(tile => tile.captured)
			.first();

		if (newest) {
			return await loadImage(newest.image);
		}
	}

	async renderBlurredMilitaryFacility(facility: MilitaryFacility, plot: Point[], type: MapType) {
		const blur = 10;

		const bounds = Point.bounds(plot, blur);

		const canvas = new Canvas(bounds.width, bounds.height);
		const context = canvas.getContext('2d');

		for (let tile of getTiles(Point.center(plot), bounds.width, bounds.height, mapBaseTileSize)) {
			const sourceCache = this.blurSourceTileCache[type as any] as Map<PackedPoint, Image>;
			let image = sourceCache.get(tile.pack());

			if (!image) {
				this.logger.log(`loading blur source ${sourceCache.size}`);
				image = await this.getTile(tile.x, tile.y, type);

				if (image) {
					sourceCache.set(tile.pack(), image);
				}
			}

			if (image) {
				context.drawImage(
					image,
					tile.x * mapBaseTileSize - bounds.x.min,
					tile.y * mapBaseTileSize - bounds.y.min
				);
			}
		}

		context.filter = `blur(${blur}px)`;
		context.drawCanvas(canvas, 0, 0);

		return {
			image: await loadImage(await canvas.toBuffer('png')),
			plot,
			top: bounds.y.min,
			left: bounds.x.min
		};
	}
}
