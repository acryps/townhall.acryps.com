import { Component } from "@acryps/page";
import { PropertyPage } from ".";
import { addIcon } from "../../assets/icons/managed";
import { convertToLegalCompanyName } from "../../../interface/company";
import { ResidentBadgeListComponent } from "../../shared/resident-badge-list";
import { PropertyService } from "../../managed/services";
import { Point } from "../../../interface/point";

export class PropertyUsageTab extends Component {
	newDwellingCount = 1;

	constructor(
		private page: PropertyPage
	) {
		super();
	}

	render() {
		const center = Point.center(Point.unpack(this.page.activePlotBoundary.shape));

		return <ui-usage>
			<ui-offices>
				{this.page.property.offices.map(office => <ui-office ui-href={`/company-office/office/${office.id}`}>
					<ui-company ui-href={`/company-office/company/${office.company.tag}`}>
						{convertToLegalCompanyName(office.company)}
					</ui-company>

					<ui-name>
						{office.name ?? office.id.split('-')[0]}
					</ui-name>

					<ui-actions>
						<ui-action ui-href={`/map/${center.x}/${center.y}/5/relocate-office/${office.id}`}>
							Relocate
						</ui-action>
					</ui-actions>
				</ui-office>)}

				<ui-action ui-href={`/company-office/register/${this.page.property.id}`}>
					{addIcon()} Create Company Here
				</ui-action>

				<ui-action ui-href={`/company-office/office/create/${this.page.property.id}`}>
					{addIcon()} Create Office for existing company
				</ui-action>
			</ui-offices>

			<ui-dwellings>
				{this.page.property.dwellings.map(dwelling => {
					const activeTenants = dwelling.tenants.filter(tenant => !tenant.end);

					return <ui-dwelling>
						<ui-name>
							Dwelling #{dwelling.id.split('-')[0]}
						</ui-name>

						{activeTenants.length ? new ResidentBadgeListComponent(activeTenants.map(tenant => tenant.inhabitant)) : <ui-vacant>
							Vacant
						</ui-vacant>}

						<ui-actions>
							{activeTenants.length != 0 && <ui-action ui-href={`/map/${center.x}/${center.y}/5/relocate-tenancy/${dwelling.id}`}>
								Relocate
							</ui-action>}
						</ui-actions>
					</ui-dwelling>;
				})}

				{this.page.property.dwellings.some(dwelling => dwelling.tenants.some(tenant => !tenant.end)) && <ui-action ui-relocate-all ui-click={async () => {
					if (!confirm('Relocate every tenancy out of this property into the closest vacant apartment elsewhere? This starts a background job and might take a while.')) {
						return;
					}

					await new PropertyService().relocateAllTenancies(this.page.property.id);

					alert('Relocation started in the background. Residents will move out as the job progresses.');
				}}>
					Relocate All
				</ui-action>}

				<ui-create>
					<ui-hint>
						Each dwelling can hold a family, which will automatically be spawned by the AI system.
						This might take some time, as the AI generator takes a lot of processing power and is not running 24/7.
					</ui-hint>

					<ui-field>
						<label>
							New Dwellings Count
						</label>

						<input type='number' min='1' max='100' $ui-value={this.newDwellingCount} />
					</ui-field>

					<ui-action ui-create-dwellings ui-click={async () => {
						this.page.property.dwellings.push(...await new PropertyService().createDwellings(this.page.property.id, this.newDwellingCount));
						this.update();
					}}>
						{addIcon()} Create Dwellings
					</ui-action>
				</ui-create>
			</ui-dwellings>
		</ui-usage>
	}
}
