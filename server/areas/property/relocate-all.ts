import { Logger } from "@acryps/log";
import { DbContext, Tenancy } from "../../managed/database";
import { Task } from "../../scheduler";
import { Point } from "../../../interface/point";

// one-shot: moves every active tenancy out of `propertyId`, each into the closest still-vacant
// dwelling found anywhere else on the map - triggered on demand from the property usage tab,
// instead of clicking "Relocate" for every dwelling by hand
export class TenancyRelocationTask extends Task {
	private logger = new Logger('tenancy-relocation');

	constructor(
		private database: DbContext,
		private propertyId: string
	) {
		super();
	}

	async run() {
		const property = await this.database.property.find(this.propertyId);
		const sourceBoundary = await property.activePlotBoundary.fetch();
		const origin = Point.center(Point.unpack(sourceBoundary.shape));

		const occupiedDwellings = [];

		for (let dwelling of await property.dwellings.toArray()) {
			if (await dwelling.tenants.where(tenant => tenant.end == null).count()) {
				occupiedDwellings.push(dwelling);
			}
		}

		if (!occupiedDwellings.length) {
			return Infinity;
		}

		const candidateProperties = await this.database.property
			.where(candidate => candidate.deactivated == null)
			.where(candidate => candidate.id != this.propertyId)
			.where(candidate => candidate.activePlotBoundaryId != null)
			.includeTree({
				id: true,

				activePlotBoundary: {
					id: true,
					shape: true
				},

				dwellings: {
					id: true,

					tenants: {
						id: true,
						end: true
					}
				}
			})
			.toArray();

		const vacancies: { dwellingId: string, distance: number }[] = [];

		for (let candidate of candidateProperties) {
			const boundary = await candidate.activePlotBoundary.fetch();
			const center = Point.center(Point.unpack(boundary.shape));
			const distance = origin.distance(center);

			for (let dwelling of await candidate.dwellings.toArray()) {
				const tenants = await dwelling.tenants.toArray();

				if (tenants.every(tenant => tenant.end != null)) {
					vacancies.push({ dwellingId: dwelling.id, distance });
				}
			}
		}

		vacancies.sort((a, b) => a.distance - b.distance);

		this.logger.log(`relocating ${occupiedDwellings.length} occupied dwellings into ${vacancies.length} vacant apartments`);

		for (let dwelling of occupiedDwellings) {
			const vacancy = vacancies.shift();

			if (!vacancy) {
				this.logger.error(`ran out of vacant apartments, stopping relocation early`);
				break;
			}

			const targetDwelling = await this.database.dwelling.find(vacancy.dwellingId);
			const activeTenancies = await dwelling.tenants.where(tenant => tenant.end == null).toArray();

			for (let tenancy of activeTenancies) {
				const resident = await tenancy.inhabitant.fetch();

				tenancy.end = new Date();
				await tenancy.update();

				const relocated = new Tenancy();
				relocated.dwelling = targetDwelling;
				relocated.inhabitant = resident;
				relocated.start = new Date();

				await relocated.create();

				resident.mainTenancyId = relocated.id;
				await resident.update();
			}
		}

		return Infinity;
	}
}
