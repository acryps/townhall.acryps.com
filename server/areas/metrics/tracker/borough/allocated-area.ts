import { BoroughMetricTracker } from ".";
import { MetricTracker } from "..";
import { PackedPoint, Point } from "../../../../../interface/point";
import { Borough, DbContext } from "../../../../managed/database";
import { boundsOfShape, fillPlotsInto } from "../../../../map/fill";
import { fetchActiveSquarePlots } from "../../../../map/fill/square";
import { fetchActiveStreetPlots } from "../../../../map/fill/street";
import { fetchActiveWaterBodyPlots } from "../../../../map/fill/water";

export class BoroughAllocatedAreaMetric extends BoroughMetricTracker {
	constructor(
		database: DbContext,
		private borough: Borough
	) {
		super(database);
	}

	tag = ['borough', this.borough.tag, 'allocated-area'];

	name = `${this.borough.name} Allocated Area`;
	description = `Pixels within ${this.borough.name}'s boundary covered by a property, a filled street, a square or a water body`;

	async fetch() {
		const boundary = await this.borough.activeBoundary.fetch();
		const shape = Point.unpack(boundary.shape);
		const boundaryPixels = Point.fill(shape);
		const area = boundsOfShape(shape);

		const plots = await this.database.plotBoundary
			.where(plot => plot.property.deactivated == null)
			.where(plot => plot.property.activePlotBoundaryId == plot.id)
			.toArray();

		const propertyPixels = new Map<PackedPoint, true>();

		for (let plot of plots) {
			for (let packed of Point.fill(Point.unpack(plot.shape)).keys()) {
				propertyPixels.set(packed, true);
			}
		}

		// reads the current fill straight from postgres, scoped to the borough's own area - no
		// process-local cache, so this always reflects whatever every replica is serving right now
		const covered = new Map<PackedPoint, unknown>();

		fillPlotsInto(await fetchActiveSquarePlots(this.database, area), covered);
		fillPlotsInto(await fetchActiveStreetPlots(this.database, area), covered);
		fillPlotsInto(await fetchActiveWaterBodyPlots(this.database, area), covered);

		let allocated = 0;

		for (let packed of boundaryPixels.keys()) {
			if (propertyPixels.has(packed) || covered.has(packed)) {
				allocated++;
			}
		}

		return allocated;
	}

	format(value: number) {
		return `${value.toLocaleString()} b²`;
	}
}
