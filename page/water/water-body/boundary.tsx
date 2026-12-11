import { Component } from "@acryps/page";
import { WaterBodyPage } from ".";
import { WaterBodyFillHistoryModel, WaterBodyService } from "../../managed/services";
import { Point } from "../../../interface/point";
import { FillBoundaryComponent } from "../../shared/fill-boundary";

export class WaterBodyBoundaryTab extends Component {
	history: WaterBodyFillHistoryModel;

	constructor(
		private page: WaterBodyPage
	) {
		super();
	}

	async onload() {
		this.history = await new WaterBodyService().getFillHistory(this.page.waterBody.id);
	}

	render() {
		return <ui-fill-history>
			<ui-hint>
				The filled area is computed automatically from the water body's areas, minus anything built on top of it.
				This history shows how that computed area changed over time.
			</ui-hint>

			<ui-fills>
				{this.history.fills.map((fill, index) => <ui-fill ui-active={fill.id == this.history.activeFillId}>
					<ui-detail>
						<ui-comment>
							Fill #{fill.id.split('-')[0]}
						</ui-comment>

						<ui-area>
							{fill.plots.reduce((area, plot) => area + Point.area(Point.unpack(plot.shape)), 0)}b²
						</ui-area>
					</ui-detail>

					{new FillBoundaryComponent(
						fill.plots.map(plot => plot.shape),
						this.history.fills[index - 1]?.plots.map(plot => plot.shape)
					)}
				</ui-fill>)}
			</ui-fills>
		</ui-fill-history>
	}
}
