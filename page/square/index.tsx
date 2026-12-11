import { Component } from "@acryps/page";
import { SquareBoundarySummaryModel, SquareService, SquareViewModel } from "../managed/services";
import { Tabs } from "../shared/tabs";
import { GeneralSquareTab } from "./general";
import { SquareBoundaryTab } from "./boundary";

export class SquarePage extends Component {
	declare parameters: { tag };

	square: SquareViewModel;
	currentBoundary: SquareBoundarySummaryModel;

	async onload() {
		this.square = await new SquareService().getSquare(this.parameters.tag);
		this.currentBoundary = this.square.boundaries.find(boundary => boundary.id == this.square.activeBoundaryId);
	}

	render(child) {
		return <ui-square>
			<ui-field>
				<input
					placeholder='Name'
					$ui-value={this.square.name}
					ui-change={() => new SquareService().rename(this.square.id, this.square.name)}
				/>
			</ui-field>

			{child ?? new Tabs()
				.addTab('General', () => new GeneralSquareTab(this))
				.addTab('Boundary', () => new SquareBoundaryTab(this))
			}
		</ui-square>
	}
}
