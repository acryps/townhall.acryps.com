import { FilledTileServer } from ".";
import { DbContext, WaterBody } from "../../../managed/database";
import { ManagedServer } from "../../../managed/server";
import { fetchActiveWaterBodyPlots } from "../../fill/water";
import { fillPlotsInto } from "../../fill";

export class WaterBodyTileServer extends FilledTileServer<WaterBody> {
	constructor(
		app: ManagedServer,
		database: DbContext
	) {
		super(
			app,
			'water-body',

			async area => {
				const map = new Map();
				fillPlotsInto(await fetchActiveWaterBodyPlots(database, area), map);
				return map;
			},

			item => ({
				fill: [0x9b, 0x92, 0xf4, 0xff],
				stroke: [0x34, 0x25, 0xdb, 0xff]
			})
		);
	}
}
