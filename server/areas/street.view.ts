import { ViewModel } from "vlserver";
import { FilledStreet, FilledStreetPlot, Street, StreetRoute } from "../managed/database";
import { BridgeViewModel } from "./bridge.view";

export class StreetViewModel extends ViewModel<Street> {
	id;

	name;
	shortName;

	size;

	activeRouteId;
	routes: StreetRouteSummaryModel[];
}

export class StreetRouteSummaryModel extends ViewModel<StreetRoute> {
	id;
	created;
	changeComment;

	path;
}

export class FilledStreetPlotModel extends ViewModel<FilledStreetPlot> {
	shape;
}

export class FilledStreetSummaryModel extends ViewModel<FilledStreet> {
	id;
	created;

	plots: FilledStreetPlotModel[];
}

// kept separate from `StreetViewModel` - the fill history is only needed by the detail page's
// boundary tab, fetched lazily, and would otherwise bloat every other request that loads a street
// (list, create, edit route action)
export class StreetFillHistoryModel extends ViewModel<Street> {
	activeFillId;
	fills: FilledStreetSummaryModel[];
}
