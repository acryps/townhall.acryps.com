import { Component } from "@acryps/page";
import { SquarePage } from ".";
import { MapComponent } from "../shared/map";
import { streetLayer } from "../shared/map/layers";
import { Point } from "../../interface/point";
import { BoundaryComponent } from "../properties/property/boundary";
import { deleteIcon, drawIcon } from "../assets/icons/managed";
import { SquareService } from "../managed/services";

export class GeneralSquareTab extends Component {
	constructor(
		private page: SquarePage
	) {
		super();
	}

	render() {
		const shape = Point.unpack(this.page.currentBoundary.shape);
		const center = Point.center(shape).floor();

		const map = new MapComponent();
		map.layers.push(streetLayer);
		map.highlight(shape);

		return <ui-general>
			{map}

			<ui-boundaries>
				<ui-hint>
					The squares boundary defines the general area of the square.
					The plot will automatically be generated based on the boundary, minus any properties already placed inside it - shown filled in on the map above.
					Squares take priority over streets and water bodies.
				</ui-hint>

				{this.page.square.boundaries.map((boundary, index) => <ui-boundary ui-active={boundary.id == this.page.currentBoundary.id}>
					<ui-name>
						{boundary.changeComment ?? `Boundary #${boundary.id.split('-')[0]}`}
					</ui-name>

					{new BoundaryComponent(boundary.shape, this.page.square.boundaries[index - 1]?.shape)}
				</ui-boundary>)}

				<ui-action ui-href={`/map/${center.x}/${center.y}/5/edit-square-boundary/${this.page.square.tag}`}>
					{drawIcon()} Edit Boundary
				</ui-action>
			</ui-boundaries>

			<ui-actions>
				<ui-action ui-click={async () => {
					await new SquareService().archive(this.page.square.id);

					history.back();
				}}>
					{deleteIcon()} Archive Square
				</ui-action>
			</ui-actions>
		</ui-general>
	}
}
