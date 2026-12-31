import { ViewModel } from "vlserver";
import { CommoditySheetView } from "../../managed/database";

export class CommoditySheetViewModel extends ViewModel<CommoditySheetView> {
	tag;
	name;
	unit;

	price;
	change;
}
