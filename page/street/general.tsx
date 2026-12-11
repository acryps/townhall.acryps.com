import { Component } from "@acryps/page";
import { StreetPage } from ".";
import { MapComponent } from "../shared/map";
import { Point } from "../../interface/point";
import { streetLayer } from "../shared/map/layers";
import { RouteComponent } from "./route";
import { deleteIcon, drawIcon } from "../assets/icons/managed";
import { StreetService } from "../managed/services";

export class GeneralStreetTab extends Component {
	constructor(
		private page: StreetPage
	) {
		super();
	}

	render() {
		const path = Point.unpack(this.page.currentRoute.path);
		const center = Point.center(path).floor();

		const map = new MapComponent();
		map.layers.push(streetLayer);
		map.highlight(path, false);

		return <ui-general>
			{map}

			<ui-routes>
				<ui-hint>
					The streets route defines the main path of the street.
					The plots will automatically be generated based on the active route and width - shown filled in on the map above.
					The plots will extend in each direction to half the streets width rounded up.
					Thicker roads get plots before smaller roads.
				</ui-hint>

				<ui-field>
					<label>
						Street Width
					</label>

					<input
						$ui-value={this.page.street.size}
						ui-change={() => new StreetService().setWidth(this.page.street.id, this.page.street.size)}
						type='number'
					/>
				</ui-field>

				{this.page.street.routes.map((route, index) => <ui-route ui-active={route.id == this.page.currentRoute.id}>
					<ui-name>
						{route.changeComment ?? `Route #${route.id.split('-')[0]}`}
					</ui-name>

					{new RouteComponent(route.path, this.page.street.routes[index - 1]?.path)}
				</ui-route>)}

				<ui-action ui-href={`/map/${center.x}/${center.y}/5/edit-route/${this.page.street.id}`}>
					{drawIcon()} Edit Route
				</ui-action>
			</ui-routes>

			<ui-actions>
				<ui-action ui-click={async () => {
					await new StreetService().archive(this.page.street.id);

					history.back();
				}}>
					{deleteIcon()} Archive Street
				</ui-action>
			</ui-actions>
		</ui-general>
	}
}
