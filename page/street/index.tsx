import { Component } from "@acryps/page";
import { StreetRouteSummaryModel, StreetService, StreetViewModel } from "../managed/services";
import { Tabs } from "../shared/tabs";
import { GeneralStreetTab } from "./general";
import { StreetBoundaryTab } from "./boundary";

export class StreetPage extends Component {
	declare parameters: { id };

	street: StreetViewModel;
	currentRoute: StreetRouteSummaryModel;

	async onload() {
		this.street = await new StreetService().getStreet(this.parameters.id);
		this.currentRoute = this.street.routes.find(route => route.id == this.street.activeRouteId);
	}

	render(child) {
		return <ui-street>
			<ui-field>
				<input
					placeholder='Name (including Street)'
					$ui-value={this.street.name}
					ui-change={() => new StreetService().rename(this.street.id, this.street.name)}
				/>
			</ui-field>

			{child ?? new Tabs()
				.addTab('General', () => new GeneralStreetTab(this))
				.addTab('Boundary', () => new StreetBoundaryTab(this))
			}
		</ui-street>
	}
}
