import { Logger } from "@acryps/log";
import { Filler, SerializedFillResult } from ".";
import { calculateDanwinstonShapePath } from "../../../interface/line";
import { PackedPoint, Point } from "../../../interface/point";
import { DbContext, Street } from "../../managed/database";
import { SquareFiller } from "./square";
import { WorkerHandle } from "../../worker";

export class StreetFiller extends Filler<Street> {
	static active: StreetFiller;

	// streets are rendered 10x wider than their configured size
	static widthScale = 10;

	// squares take priority over streets - if a street passes through a square, the square wins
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

	rank(a: Street, b: Street) {
		if (a.size == b.size) {
			return a.name?.localeCompare(b.name);
		}

		return b.size - a.size;
	}

	async fill(source: Street) {
		const points = [];
		const shape = Point.unpack((await source.activeRoute.fetch()).path);
		const searchField = Point.searchMap(source.size * StreetFiller.widthScale);

		for (let point of calculateDanwinstonShapePath(shape, false)) {
			for (let offset of searchField) {
				const target = point.add(offset);
				const packed = target.pack();

				points.push(packed);
			}
		}

		return points;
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
