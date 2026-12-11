import { Component } from "@acryps/page";
import { WaterBodyPage } from ".";
import { WaterBodyService } from "../../managed/services";
import { BoundaryComponent } from "../../properties/property/boundary";
import { addIcon } from "../../assets/icons/managed";
import { Point } from "../../../interface/point";

export class GeneralWaterBodyTab extends Component {
	constructor(
		private page: WaterBodyPage
	) {
		super();
	}

	render() {
		const center = Point.center(
			this.page.waterBody.areas
				.flatMap(area => Point.unpack(area.shape))
		).floor();

		return <ui-general>
			<ui-areas>
				<ui-hint>
					The areas defined here define the general area where the water is present.
					The areas include the shoreline and beaches.

					Water plots will automatically be generated based on the areas.
					Any other plot will remove are from the water body.
				</ui-hint>

				<ui-actions>
					<ui-action ui-href={`/map/${center.x}/${center.y}/5/create-water-body/${this.page.waterBody.tag}`}>
						{addIcon()} Add Area
					</ui-action>
				</ui-actions>

				{this.page.waterBody.areas.map(area => <ui-area ui-archived={!!area.archived}>
					<ui-detail>
						<ui-actions>
							{area.archived ? <ui-action ui-click={async () => {
								await new WaterBodyService().unarchive(area.id);
								area.archived = null;

								this.update();
							}}>
								Reactivate
							</ui-action> : <ui-action ui-click={async () => {
								await new WaterBodyService().archive(area.id);
								area.archived = new Date();

								this.update();
							}}>
								Archive
							</ui-action>}
						</ui-actions>
					</ui-detail>

					{new BoundaryComponent(area.shape)}
				</ui-area>)}
			</ui-areas>
		</ui-general>
	}
}
