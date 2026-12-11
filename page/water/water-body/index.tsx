import { Component } from "@acryps/page";
import { WaterBodyService, WaterBodyViewModel } from "../../managed/services";
import { Tabs } from "../../shared/tabs";
import { GeneralWaterBodyTab } from "./general";
import { WaterBodyBoundaryTab } from "./boundary";

export class WaterBodyPage extends Component {
	declare parameters: { tag };

	waterBody: WaterBodyViewModel;

	async onload() {
		this.waterBody = await new WaterBodyService().getWaterBody(this.parameters.tag);
	}

	render() {
		return <ui-water-body>
			<ui-field>
				<input
					placeholder='Name (including Lake, River, ...)'
					$ui-value={this.waterBody.name}
					ui-change={() => new WaterBodyService().rename(this.waterBody.id, this.waterBody.name)}
				/>
			</ui-field>

			{new Tabs()
				.addTab('General', () => new GeneralWaterBodyTab(this))
				.addTab('Boundary', () => new WaterBodyBoundaryTab(this))
			}
		</ui-water-body>
	}
}
