import { Component } from "@acryps/page";
import { CommoditySheetViewModel, MarketService } from "../../managed/services";
import { Time } from "../../../interface/time";

export class MarketSheetPage extends Component {
	items: CommoditySheetViewModel[];
	loadedAt: Time;

	async onload() {
		this.items = await new MarketService().getSheet();
		this.loadedAt = Time.now();
	}

	render() {
		return <ui-sheet>
			<ui-title>
				Market at {this.loadedAt.toString()}
			</ui-title>

			<ui-list>
				{this.items.map(item => this.renderRow(item))}
			</ui-list>
		</ui-sheet>;
	}

	renderRow(item: CommoditySheetViewModel) {
		const price = formatSheetPrice(item.price);

		return <ui-item ui-href={`/market/commodity/${item.tag}`}>
			<ui-label>
				<ui-name>
					{item.name}
				</ui-name>

				<ui-unit>
					{item.unit}
				</ui-unit>
			</ui-label>

			<ui-value>
				<ui-price>
					{price.main}<ui-precise>{price.precise}</ui-precise>
				</ui-price>

				<ui-change ui-direction={item.change == null ? 'flat' : item.change > 0 ? 'up' : item.change < 0 ? 'down' : 'flat'}>
					{item.change != null ? `${item.change >= 0 ? '+' : ''}${item.change.toFixed(2)}%` : '?%'}
				</ui-change>
			</ui-value>
		</ui-item>;
	}
}

// always 4 decimals, the last two de-emphasized in ui-precise, regardless of the commodity's actual price magnitude
const formatSheetPrice = (price: number) => {
	if (price == null) {
		return { main: '?', precise: '' };
	}

	const fixed = price.toFixed(4);

	return {
		main: fixed.slice(0, -2),
		precise: fixed.slice(-2)
	};
};
