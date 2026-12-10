import { FilledTileServer } from ".";
import { PackedPoint } from "../../../../interface/point";
import { DbContext, Square, Street } from "../../../managed/database";
import { ManagedServer } from "../../../managed/server";
import { fetchActiveStreetPlots } from "../../fill/street";
import { fetchActiveSquarePlots } from "../../fill/square";
import { BoundingBox, fillPlotsInto } from "../../fill";

type StreetOrSquare = Street | Square;

export class StreetTileServer extends FilledTileServer<StreetOrSquare> {
	constructor(
		app: ManagedServer,
		database: DbContext
	) {
		// squares are drawn as part of the street layer, so it stays a single resource. squares outrank
		// streets, so they're rasterized second - overwriting any street pixel they also cover
		const fetchFilled = async (area: BoundingBox) => {
			const merged = new Map<PackedPoint, StreetOrSquare>();

			fillPlotsInto(await fetchActiveStreetPlots(database, area), merged);
			fillPlotsInto(await fetchActiveSquarePlots(database, area), merged);

			return merged;
		};

		super(
			app,
			'street',

			fetchFilled,

			item => item instanceof Square ? ({
				fill: [0x8c, 0x8c, 0x8c, 0xff],
				stroke: [0x5c, 0x5c, 0x5c, 0xff]
			}) : ({
				fill: [0xbc, 0xbc, 0xbc, 0xff],
				stroke: [0x7c, 0x7c, 0x7c, 0xff]
			})
		);
	}
}
