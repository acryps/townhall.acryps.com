import { Canvas } from "skia-canvas";
import { PackedPoint, Point } from "../../../../interface/point";
import { ManagedServer } from "../../../managed/server";
import { setImmediate } from "timers/promises";
import { Logger } from "@acryps/log";
import { BoundingBox } from "../../fill";

type Color = {
	fill: [number, number, number, number],
	stroke: [number, number, number, number]
};

export class FilledTileServer<ItemType extends { id: string }> {
	constructor(
		app: ManagedServer,
		route: string,

		// queries postgres directly for whatever currently covers this area - no process-local cache,
		// so every replica serving this route sees the same thing
		fetchFilled: (area: BoundingBox) => Promise<Map<PackedPoint, ItemType>>,

		colorize: (item: ItemType) => Color | Promise<Color>
	) {
		const size = 500;
		const logger = new Logger('filled-tile').child(route);

		app.app.get(`/tile/${route}/:x/:y`, async (request, response) => {
			const regionX = +request.params.x;
			const regionY = +request.params.y;

			const task = logger.task(`${regionX},${regionY}`);
			task.log('start');

			const offset = new Point(regionX * size, regionY * size);

			const canvas = new Canvas(size, size);
			const context = canvas.getContext('2d');

			const imageData = context.createImageData(size, size);

			const source = await fetchFilled({
				minimumX: offset.x,
				minimumY: offset.y,
				maximumX: offset.x + size - 1,
				maximumY: offset.y + size - 1
			});

			const colors = new Map<ItemType, Color>();

			const cursor = offset.copy();
			let index = 0;

			for (; cursor.y < offset.y + size; cursor.y++) {
				for (cursor.x = offset.x; cursor.x < offset.x + size; cursor.x++) {
					const pack = cursor.pack();
					const item = source.get(pack);

					if (item) {
						let color = colors.get(item);

						if (!color) {
							color = await colorize(item);
							colors.set(item, color);
						}

						if (
							source.get(cursor.copy(-1, 0).pack()) == item &&
							source.get(cursor.copy(1, 0).pack()) == item &&
							source.get(cursor.copy(0, -1).pack()) == item &&
							source.get(cursor.copy(0, 1).pack()) == item
						) {
							imageData.data.set(color.fill, index);
						} else {
							imageData.data.set(color.stroke, index);
						}
					}

					index += 4;
				}

				// yield between rows so one tile can't stall the whole event loop
				await setImmediate();
			}

			context.putImageData(imageData, 0, 0);

			response.contentType('image/png');
			response.end(await canvas.toBuffer('png'));

			task.finish('end');
		});

		app.app.get(`/pick/${route}/:x/:y`, async (request, response) => {
			const x = +request.params.x;
			const y = +request.params.y;

			const source = await fetchFilled({ minimumX: x, minimumY: y, maximumX: x, maximumY: y });
			const item = source.get(new Point(x, y).pack());

			if (item) {
				return response.json(item.id);
			}

			response.json(null);
		});
	}
}
