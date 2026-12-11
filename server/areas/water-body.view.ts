import { ViewModel } from "vlserver";
import { FilledWaterBody, FilledWaterBodyPlot, WaterBody, WaterBodyArea } from "../managed/database";

export class WaterBodyViewModel extends ViewModel<WaterBody> {
	id;
	tag;

	name;

	areas: WaterBodyAreaViewModel[];
}

export class WaterBodyAreaViewModel extends ViewModel<WaterBodyArea> {
	id;
	created;
	archived;

	shape;
}

export class FilledWaterBodyPlotModel extends ViewModel<FilledWaterBodyPlot> {
	shape;
}

export class FilledWaterBodySummaryModel extends ViewModel<FilledWaterBody> {
	id;
	created;

	plots: FilledWaterBodyPlotModel[];
}

// kept separate from `WaterBodyViewModel` - the fill history is only needed by the detail page's
// boundary tab, fetched lazily, and would otherwise bloat every other request that loads a water
// body (list, create, add area action)
export class WaterBodyFillHistoryModel extends ViewModel<WaterBody> {
	activeFillId;
	fills: FilledWaterBodySummaryModel[];
}
