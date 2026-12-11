import { ViewModel } from "vlserver";
import { FilledSquare, FilledSquarePlot, Square, SquareBoundary } from "../managed/database";

export class SquareViewModel extends ViewModel<Square> {
	id;
	tag;

	name;

	activeBoundaryId;
	boundaries: SquareBoundarySummaryModel[];
}

export class SquareBoundarySummaryModel extends ViewModel<SquareBoundary> {
	id;
	created;
	changeComment;

	shape;
}

export class FilledSquarePlotModel extends ViewModel<FilledSquarePlot> {
	shape;
}

export class FilledSquareSummaryModel extends ViewModel<FilledSquare> {
	id;
	created;

	plots: FilledSquarePlotModel[];
}

// kept separate from `SquareViewModel` - the fill history is only needed by the detail page's
// boundary tab, fetched lazily, and would otherwise bloat every other request that loads a square
// (list, create, edit boundary action)
export class SquareFillHistoryModel extends ViewModel<Square> {
	activeFillId;
	fills: FilledSquareSummaryModel[];
}
