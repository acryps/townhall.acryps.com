export enum CompanyType {
	company = "company",
	department = "department",
	governmentCompany = "government_company",
	guild = "guild",
	nonProfit = "non_profit"
}

export enum ItemContextLinkRank {
	far = "far",
	near = "near",
	primary = "primary"
}

export enum StockSeedRuleOperation {
	add = "add",
	apply = "apply",
	subtract = "subtract"
}

export enum StockSeedRuleProperty {
	quality = "quality",
	quantity = "quantity"
}

export class BoroughSummaryModel {
	activeBoundary: BoroughBoundaryShapeModel;
	district: DistrictSummaryModel;
	banner: string;
	color: string;
	contextTagline: string;
	id: string;
	incorporation: Date;
	name: string;
	tag: string;

	private static $build(raw) {
		const item = new BoroughSummaryModel();
		raw.activeBoundary === undefined || (item.activeBoundary = raw.activeBoundary ? BoroughBoundaryShapeModel["$build"](raw.activeBoundary) : null)
		raw.district === undefined || (item.district = raw.district ? DistrictSummaryModel["$build"](raw.district) : null)
		raw.banner === undefined || (item.banner = raw.banner === null ? null : `${raw.banner}`)
		raw.color === undefined || (item.color = raw.color === null ? null : `${raw.color}`)
		raw.contextTagline === undefined || (item.contextTagline = raw.contextTagline === null ? null : `${raw.contextTagline}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.incorporation === undefined || (item.incorporation = raw.incorporation ? new Date(raw.incorporation) : null)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class BoroughViewModel {
	boundaries: BoroughBoundarySummaryModel[];
	district: DistrictViewModel;
	activeBoundaryId: string;
	banner: string;
	color: string;
	description: string;
	id: string;
	incorporation: Date;
	name: string;
	tag: string;

	private static $build(raw) {
		const item = new BoroughViewModel();
		raw.boundaries === undefined || (item.boundaries = raw.boundaries ? raw.boundaries.map(i => BoroughBoundarySummaryModel["$build"](i)) : null)
		raw.district === undefined || (item.district = raw.district ? DistrictViewModel["$build"](raw.district) : null)
		raw.activeBoundaryId === undefined || (item.activeBoundaryId = raw.activeBoundaryId === null ? null : `${raw.activeBoundaryId}`)
		raw.banner === undefined || (item.banner = raw.banner === null ? null : `${raw.banner}`)
		raw.color === undefined || (item.color = raw.color === null ? null : `${raw.color}`)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.incorporation === undefined || (item.incorporation = raw.incorporation ? new Date(raw.incorporation) : null)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class BridgeViewModel {
	id: string;
	name: string;
	path: string;

	private static $build(raw) {
		const item = new BridgeViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.path === undefined || (item.path = raw.path === null ? null : `${raw.path}`)
		
		return item;
	}
}

export class CompanySummaryModel {
	banner: string;
	id: string;
	name: string;
	purpose: string;
	tag: string;
	type: CompanyType;

	private static $build(raw) {
		const item = new CompanySummaryModel();
		raw.banner === undefined || (item.banner = raw.banner === null ? null : `${raw.banner}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.purpose === undefined || (item.purpose = raw.purpose === null ? null : `${raw.purpose}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		raw.type === undefined || (item.type = raw.type)
		
		return item;
	}
}

export class OfficeSummaryModel {
	property: PropertySummaryModel;
	id: string;
	name: string;

	private static $build(raw) {
		const item = new OfficeSummaryModel();
		raw.property === undefined || (item.property = raw.property ? PropertySummaryModel["$build"](raw.property) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class OfficeCapacityViewModel {
	id: string;
	issued: Date;
	size: number;

	private static $build(raw) {
		const item = new OfficeCapacityViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.issued === undefined || (item.issued = raw.issued ? new Date(raw.issued) : null)
		raw.size === undefined || (item.size = raw.size === null ? null : +raw.size)
		
		return item;
	}
}

export class HistoryEntryViewModel {
	name: string;
	date: Date;

	private static $build(raw) {
		const item = new HistoryEntryViewModel();
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.date === undefined || (item.date = raw.date ? new Date(raw.date) : null)
		
		return item;
	}
}

export class PlayerViewModel {
	id: string;
	username: string;

	private static $build(raw) {
		const item = new PlayerViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.username === undefined || (item.username = raw.username === null ? null : `${raw.username}`)
		
		return item;
	}
}

export class PropertyTypeViewModel {
	code: string;
	color: string;
	id: string;
	name: string;

	private static $build(raw) {
		const item = new PropertyTypeViewModel();
		raw.code === undefined || (item.code = raw.code === null ? null : `${raw.code}`)
		raw.color === undefined || (item.color = raw.color === null ? null : `${raw.color}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class PropertySummaryModel {
	activePlotBoundary: PlotBoundaryShapeModel;
	borough: BoroughSummaryModel;
	historicListingGrade: HistoricListingGradeViewModel;
	type: PropertyTypeViewModel;
	created: Date;
	deactivated: Date;
	id: string;
	name: string;

	private static $build(raw) {
		const item = new PropertySummaryModel();
		raw.activePlotBoundary === undefined || (item.activePlotBoundary = raw.activePlotBoundary ? PlotBoundaryShapeModel["$build"](raw.activePlotBoundary) : null)
		raw.borough === undefined || (item.borough = raw.borough ? BoroughSummaryModel["$build"](raw.borough) : null)
		raw.historicListingGrade === undefined || (item.historicListingGrade = raw.historicListingGrade ? HistoricListingGradeViewModel["$build"](raw.historicListingGrade) : null)
		raw.type === undefined || (item.type = raw.type ? PropertyTypeViewModel["$build"](raw.type) : null)
		raw.created === undefined || (item.created = raw.created ? new Date(raw.created) : null)
		raw.deactivated === undefined || (item.deactivated = raw.deactivated ? new Date(raw.deactivated) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class PropertyOverviewModel {
	activePlotBoundary: PlotBoundaryShapeModel;
	borough: BoroughSummaryModel;
	type: PropertyTypeViewModel;
	id: string;
	name: string;

	private static $build(raw) {
		const item = new PropertyOverviewModel();
		raw.activePlotBoundary === undefined || (item.activePlotBoundary = raw.activePlotBoundary ? PlotBoundaryShapeModel["$build"](raw.activePlotBoundary) : null)
		raw.borough === undefined || (item.borough = raw.borough ? BoroughSummaryModel["$build"](raw.borough) : null)
		raw.type === undefined || (item.type = raw.type ? PropertyTypeViewModel["$build"](raw.type) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class PropertyViewModel {
	borough: BoroughSummaryModel;
	historicListingGrade: HistoricListingGradeViewModel;
	buildings: BuildingSummaryModel[];
	dwellings: PropertyDwellingViewModel[];
	historicListingModifiers: PropertyHistoricListingModifierViewModel[];
	militaryFacilities: MilitaryFacilityViewModel[];
	offices: OfficeViewModel[];
	owners: PropertyOwnerViewModel[];
	plotBoundaries: PlotBoundarySummaryModel[];
	trainStations: PropertyTrainStationViewModel[];
	type: PropertyTypeViewModel;
	activePlotBoundaryId: string;
	code: string;
	deactivated: Date;
	historicListingRegisteredAt: Date;
	id: string;
	name: string;

	private static $build(raw) {
		const item = new PropertyViewModel();
		raw.borough === undefined || (item.borough = raw.borough ? BoroughSummaryModel["$build"](raw.borough) : null)
		raw.historicListingGrade === undefined || (item.historicListingGrade = raw.historicListingGrade ? HistoricListingGradeViewModel["$build"](raw.historicListingGrade) : null)
		raw.buildings === undefined || (item.buildings = raw.buildings ? raw.buildings.map(i => BuildingSummaryModel["$build"](i)) : null)
		raw.dwellings === undefined || (item.dwellings = raw.dwellings ? raw.dwellings.map(i => PropertyDwellingViewModel["$build"](i)) : null)
		raw.historicListingModifiers === undefined || (item.historicListingModifiers = raw.historicListingModifiers ? raw.historicListingModifiers.map(i => PropertyHistoricListingModifierViewModel["$build"](i)) : null)
		raw.militaryFacilities === undefined || (item.militaryFacilities = raw.militaryFacilities ? raw.militaryFacilities.map(i => MilitaryFacilityViewModel["$build"](i)) : null)
		raw.offices === undefined || (item.offices = raw.offices ? raw.offices.map(i => OfficeViewModel["$build"](i)) : null)
		raw.owners === undefined || (item.owners = raw.owners ? raw.owners.map(i => PropertyOwnerViewModel["$build"](i)) : null)
		raw.plotBoundaries === undefined || (item.plotBoundaries = raw.plotBoundaries ? raw.plotBoundaries.map(i => PlotBoundarySummaryModel["$build"](i)) : null)
		raw.trainStations === undefined || (item.trainStations = raw.trainStations ? raw.trainStations.map(i => PropertyTrainStationViewModel["$build"](i)) : null)
		raw.type === undefined || (item.type = raw.type ? PropertyTypeViewModel["$build"](raw.type) : null)
		raw.activePlotBoundaryId === undefined || (item.activePlotBoundaryId = raw.activePlotBoundaryId === null ? null : `${raw.activePlotBoundaryId}`)
		raw.code === undefined || (item.code = raw.code === null ? null : `${raw.code}`)
		raw.deactivated === undefined || (item.deactivated = raw.deactivated ? new Date(raw.deactivated) : null)
		raw.historicListingRegisteredAt === undefined || (item.historicListingRegisteredAt = raw.historicListingRegisteredAt ? new Date(raw.historicListingRegisteredAt) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class PropertyOwnerViewModel {
	aquiredValuation: ValuationSummaryModel;
	owner: LegalEntityViewModel;
	aquired: Date;
	id: string;
	share: number;
	sold: Date;

	private static $build(raw) {
		const item = new PropertyOwnerViewModel();
		raw.aquiredValuation === undefined || (item.aquiredValuation = raw.aquiredValuation ? ValuationSummaryModel["$build"](raw.aquiredValuation) : null)
		raw.owner === undefined || (item.owner = raw.owner ? LegalEntityViewModel["$build"](raw.owner) : null)
		raw.aquired === undefined || (item.aquired = raw.aquired ? new Date(raw.aquired) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.share === undefined || (item.share = raw.share === null ? null : +raw.share)
		raw.sold === undefined || (item.sold = raw.sold ? new Date(raw.sold) : null)
		
		return item;
	}
}

export class PropertyDwellingViewModel {
	tenants: TenantViewModel[];
	id: string;

	private static $build(raw) {
		const item = new PropertyDwellingViewModel();
		raw.tenants === undefined || (item.tenants = raw.tenants ? raw.tenants.map(i => TenantViewModel["$build"](i)) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class TenantViewModel {
	inhabitant: ResidentSummaryModel;
	end: Date;
	id: string;
	start: Date;

	private static $build(raw) {
		const item = new TenantViewModel();
		raw.inhabitant === undefined || (item.inhabitant = raw.inhabitant ? ResidentSummaryModel["$build"](raw.inhabitant) : null)
		raw.end === undefined || (item.end = raw.end ? new Date(raw.end) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.start === undefined || (item.start = raw.start ? new Date(raw.start) : null)
		
		return item;
	}
}

export class SquareViewModel {
	boundaries: SquareBoundarySummaryModel[];
	activeBoundaryId: string;
	id: string;
	name: string;
	tag: string;

	private static $build(raw) {
		const item = new SquareViewModel();
		raw.boundaries === undefined || (item.boundaries = raw.boundaries ? raw.boundaries.map(i => SquareBoundarySummaryModel["$build"](i)) : null)
		raw.activeBoundaryId === undefined || (item.activeBoundaryId = raw.activeBoundaryId === null ? null : `${raw.activeBoundaryId}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class SquareBoundarySummaryModel {
	changeComment: string;
	created: Date;
	id: string;
	shape: string;

	private static $build(raw) {
		const item = new SquareBoundarySummaryModel();
		raw.changeComment === undefined || (item.changeComment = raw.changeComment === null ? null : `${raw.changeComment}`)
		raw.created === undefined || (item.created = raw.created ? new Date(raw.created) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.shape === undefined || (item.shape = raw.shape === null ? null : `${raw.shape}`)
		
		return item;
	}
}

export class FilledSquarePlotModel {
	shape: string;

	private static $build(raw) {
		const item = new FilledSquarePlotModel();
		raw.shape === undefined || (item.shape = raw.shape === null ? null : `${raw.shape}`)
		
		return item;
	}
}

export class FilledSquareSummaryModel {
	plots: FilledSquarePlotModel[];
	created: Date;
	id: string;

	private static $build(raw) {
		const item = new FilledSquareSummaryModel();
		raw.plots === undefined || (item.plots = raw.plots ? raw.plots.map(i => FilledSquarePlotModel["$build"](i)) : null)
		raw.created === undefined || (item.created = raw.created ? new Date(raw.created) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class SquareFillHistoryModel {
	fills: FilledSquareSummaryModel[];
	activeFillId: string;

	private static $build(raw) {
		const item = new SquareFillHistoryModel();
		raw.fills === undefined || (item.fills = raw.fills ? raw.fills.map(i => FilledSquareSummaryModel["$build"](i)) : null)
		raw.activeFillId === undefined || (item.activeFillId = raw.activeFillId === null ? null : `${raw.activeFillId}`)
		
		return item;
	}
}

export class StreetViewModel {
	routes: StreetRouteSummaryModel[];
	activeRouteId: string;
	id: string;
	name: string;
	shortName: string;
	size: number;

	private static $build(raw) {
		const item = new StreetViewModel();
		raw.routes === undefined || (item.routes = raw.routes ? raw.routes.map(i => StreetRouteSummaryModel["$build"](i)) : null)
		raw.activeRouteId === undefined || (item.activeRouteId = raw.activeRouteId === null ? null : `${raw.activeRouteId}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.shortName === undefined || (item.shortName = raw.shortName === null ? null : `${raw.shortName}`)
		raw.size === undefined || (item.size = raw.size === null ? null : +raw.size)
		
		return item;
	}
}

export class StreetRouteSummaryModel {
	changeComment: string;
	created: Date;
	id: string;
	path: string;

	private static $build(raw) {
		const item = new StreetRouteSummaryModel();
		raw.changeComment === undefined || (item.changeComment = raw.changeComment === null ? null : `${raw.changeComment}`)
		raw.created === undefined || (item.created = raw.created ? new Date(raw.created) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.path === undefined || (item.path = raw.path === null ? null : `${raw.path}`)
		
		return item;
	}
}

export class FilledStreetPlotModel {
	shape: string;

	private static $build(raw) {
		const item = new FilledStreetPlotModel();
		raw.shape === undefined || (item.shape = raw.shape === null ? null : `${raw.shape}`)
		
		return item;
	}
}

export class FilledStreetSummaryModel {
	plots: FilledStreetPlotModel[];
	created: Date;
	id: string;

	private static $build(raw) {
		const item = new FilledStreetSummaryModel();
		raw.plots === undefined || (item.plots = raw.plots ? raw.plots.map(i => FilledStreetPlotModel["$build"](i)) : null)
		raw.created === undefined || (item.created = raw.created ? new Date(raw.created) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class StreetFillHistoryModel {
	fills: FilledStreetSummaryModel[];
	activeFillId: string;

	private static $build(raw) {
		const item = new StreetFillHistoryModel();
		raw.fills === undefined || (item.fills = raw.fills ? raw.fills.map(i => FilledStreetSummaryModel["$build"](i)) : null)
		raw.activeFillId === undefined || (item.activeFillId = raw.activeFillId === null ? null : `${raw.activeFillId}`)
		
		return item;
	}
}

export class WaterBodyViewModel {
	areas: WaterBodyAreaViewModel[];
	id: string;
	name: string;
	tag: string;

	private static $build(raw) {
		const item = new WaterBodyViewModel();
		raw.areas === undefined || (item.areas = raw.areas ? raw.areas.map(i => WaterBodyAreaViewModel["$build"](i)) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class WaterBodyAreaViewModel {
	archived: Date;
	created: Date;
	id: string;
	shape: string;

	private static $build(raw) {
		const item = new WaterBodyAreaViewModel();
		raw.archived === undefined || (item.archived = raw.archived ? new Date(raw.archived) : null)
		raw.created === undefined || (item.created = raw.created ? new Date(raw.created) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.shape === undefined || (item.shape = raw.shape === null ? null : `${raw.shape}`)
		
		return item;
	}
}

export class FilledWaterBodyPlotModel {
	shape: string;

	private static $build(raw) {
		const item = new FilledWaterBodyPlotModel();
		raw.shape === undefined || (item.shape = raw.shape === null ? null : `${raw.shape}`)
		
		return item;
	}
}

export class FilledWaterBodySummaryModel {
	plots: FilledWaterBodyPlotModel[];
	created: Date;
	id: string;

	private static $build(raw) {
		const item = new FilledWaterBodySummaryModel();
		raw.plots === undefined || (item.plots = raw.plots ? raw.plots.map(i => FilledWaterBodyPlotModel["$build"](i)) : null)
		raw.created === undefined || (item.created = raw.created ? new Date(raw.created) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class WaterBodyFillHistoryModel {
	fills: FilledWaterBodySummaryModel[];
	activeFillId: string;

	private static $build(raw) {
		const item = new WaterBodyFillHistoryModel();
		raw.fills === undefined || (item.fills = raw.fills ? raw.fills.map(i => FilledWaterBodySummaryModel["$build"](i)) : null)
		raw.activeFillId === undefined || (item.activeFillId = raw.activeFillId === null ? null : `${raw.activeFillId}`)
		
		return item;
	}
}

export class WorkOfferSummaryModel {
	closed: Date;
	count: number;
	id: string;
	title: string;

	private static $build(raw) {
		const item = new WorkOfferSummaryModel();
		raw.closed === undefined || (item.closed = raw.closed ? new Date(raw.closed) : null)
		raw.count === undefined || (item.count = raw.count === null ? null : +raw.count)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class WorkContractSummaryModel {
	canceled: Date;
	dailySalary: number;
	id: string;
	signed: Date;

	private static $build(raw) {
		const item = new WorkContractSummaryModel();
		raw.canceled === undefined || (item.canceled = raw.canceled ? new Date(raw.canceled) : null)
		raw.dailySalary === undefined || (item.dailySalary = raw.dailySalary === null ? null : +raw.dailySalary)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.signed === undefined || (item.signed = raw.signed ? new Date(raw.signed) : null)
		
		return item;
	}
}

export class BoroughBoundaryShapeModel {
	id: string;
	shape: string;

	private static $build(raw) {
		const item = new BoroughBoundaryShapeModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.shape === undefined || (item.shape = raw.shape === null ? null : `${raw.shape}`)
		
		return item;
	}
}

export class ChangeFrameViewModel {
	hash: string;
	captured: Date;

	private static $build(raw) {
		const item = new ChangeFrameViewModel();
		raw.hash === undefined || (item.hash = raw.hash === null ? null : `${raw.hash}`)
		raw.captured === undefined || (item.captured = raw.captured ? new Date(raw.captured) : null)
		
		return item;
	}
}

export class CityViewModel {
	centerX: number;
	centerY: number;
	description: string;
	id: string;
	incorporated: Date;
	mainImpressionId: string;
	name: string;

	private static $build(raw) {
		const item = new CityViewModel();
		raw.centerX === undefined || (item.centerX = raw.centerX === null ? null : +raw.centerX)
		raw.centerY === undefined || (item.centerY = raw.centerY === null ? null : +raw.centerY)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.incorporated === undefined || (item.incorporated = raw.incorporated ? new Date(raw.incorporated) : null)
		raw.mainImpressionId === undefined || (item.mainImpressionId = raw.mainImpressionId === null ? null : `${raw.mainImpressionId}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class EpochTimelineModel {
	end: Date;
	id: string;
	offset: number;
	rate: number;
	start: Date;

	private static $build(raw) {
		const item = new EpochTimelineModel();
		raw.end === undefined || (item.end = raw.end ? new Date(raw.end) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.offset === undefined || (item.offset = raw.offset === null ? null : +raw.offset)
		raw.rate === undefined || (item.rate = raw.rate === null ? null : +raw.rate)
		raw.start === undefined || (item.start = raw.start ? new Date(raw.start) : null)
		
		return item;
	}
}

export class PlayerPositionViewModel {
	id: string;
	x: number;
	y: number;
	time: Date;
	username: string;

	private static $build(raw) {
		const item = new PlayerPositionViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.x === undefined || (item.x = raw.x === null ? null : +raw.x)
		raw.y === undefined || (item.y = raw.y === null ? null : +raw.y)
		raw.time === undefined || (item.time = raw.time ? new Date(raw.time) : null)
		raw.username === undefined || (item.username = raw.username === null ? null : `${raw.username}`)
		
		return item;
	}
}

export class HistoricListingGradeViewModel {
	description: string;
	grade: number;
	id: string;
	name: string;

	private static $build(raw) {
		const item = new HistoricListingGradeViewModel();
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.grade === undefined || (item.grade = raw.grade === null ? null : +raw.grade)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class PropertyHistoricListingModifierViewModel {
	historicListingModifier: HistoricListingModifierViewModel;
	id: string;

	private static $build(raw) {
		const item = new PropertyHistoricListingModifierViewModel();
		raw.historicListingModifier === undefined || (item.historicListingModifier = raw.historicListingModifier ? HistoricListingModifierViewModel["$build"](raw.historicListingModifier) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class HistoricListingModifierViewModel {
	description: string;
	id: string;
	name: string;
	shortName: string;

	private static $build(raw) {
		const item = new HistoricListingModifierViewModel();
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.shortName === undefined || (item.shortName = raw.shortName === null ? null : `${raw.shortName}`)
		
		return item;
	}
}

export class ImpressionViewModel {
	id: string;
	title: string;

	private static $build(raw) {
		const item = new ImpressionViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class ItemContextSummaryModel {
	id: string;
	itemId: string;
	name: string;
	tagline: string;

	private static $build(raw) {
		const item = new ItemContextSummaryModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.itemId === undefined || (item.itemId = raw.itemId === null ? null : `${raw.itemId}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.tagline === undefined || (item.tagline = raw.tagline === null ? null : `${raw.tagline}`)
		
		return item;
	}
}

export class ItemContextLinkViewModel {
	target: ItemContextSummaryModel;
	connection: string;
	id: string;

	private static $build(raw) {
		const item = new ItemContextLinkViewModel();
		raw.target === undefined || (item.target = raw.target ? ItemContextSummaryModel["$build"](raw.target) : null)
		raw.connection === undefined || (item.connection = raw.connection === null ? null : `${raw.connection}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class ItemContextFragmentViewModel {
	content: string;
	id: string;
	rank: ItemContextLinkRank;
	title: string;

	private static $build(raw) {
		const item = new ItemContextFragmentViewModel();
		raw.content === undefined || (item.content = raw.content === null ? null : `${raw.content}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.rank === undefined || (item.rank = raw.rank)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class LawHouseSessionSummaryModel {
	scope: DistrictViewModel;
	ended: Date;
	id: string;
	started: Date;

	private static $build(raw) {
		const item = new LawHouseSessionSummaryModel();
		raw.scope === undefined || (item.scope = raw.scope ? DistrictViewModel["$build"](raw.scope) : null)
		raw.ended === undefined || (item.ended = raw.ended ? new Date(raw.ended) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.started === undefined || (item.started = raw.started ? new Date(raw.started) : null)
		
		return item;
	}
}

export class LawHouseSessionaryViewModel {
	resident: ResidentSummaryModel;
	id: string;

	private static $build(raw) {
		const item = new LawHouseSessionaryViewModel();
		raw.resident === undefined || (item.resident = raw.resident ? ResidentSummaryModel["$build"](raw.resident) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class LawHouseSessionProtocolViewModel {
	person: ResidentSummaryModel;
	id: string;
	message: string;
	said: Date;

	private static $build(raw) {
		const item = new LawHouseSessionProtocolViewModel();
		raw.person === undefined || (item.person = raw.person ? ResidentSummaryModel["$build"](raw.person) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.message === undefined || (item.message = raw.message === null ? null : `${raw.message}`)
		raw.said === undefined || (item.said = raw.said ? new Date(raw.said) : null)
		
		return item;
	}
}

export class LegalEntityViewModel {
	borough: BoroughSummaryModel;
	company: CompanySummaryModel;
	resident: ResidentSummaryModel;
	id: string;
	referenceCount: number;
	state: boolean;

	private static $build(raw) {
		const item = new LegalEntityViewModel();
		raw.borough === undefined || (item.borough = raw.borough ? BoroughSummaryModel["$build"](raw.borough) : null)
		raw.company === undefined || (item.company = raw.company ? CompanySummaryModel["$build"](raw.company) : null)
		raw.resident === undefined || (item.resident = raw.resident ? ResidentSummaryModel["$build"](raw.resident) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.referenceCount === undefined || (item.referenceCount = raw.referenceCount === null ? null : +raw.referenceCount)
		raw.state === undefined || (item.state = !!raw.state)
		
		return item;
	}
}

export class ResidentAssessmentParameterDistributionViewModel {
	assessmentCount: number;
	id: string;
	prompt: string;
	high: string;
	ranges: string;
	low: string;

	private static $build(raw) {
		const item = new ResidentAssessmentParameterDistributionViewModel();
		raw.assessmentCount === undefined || (item.assessmentCount = raw.assessmentCount === null ? null : +raw.assessmentCount)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.prompt === undefined || (item.prompt = raw.prompt === null ? null : `${raw.prompt}`)
		raw.high === undefined || (item.high = raw.high === null ? null : `${raw.high}`)
		raw.ranges === undefined || (item.ranges = raw.ranges === null ? null : `${raw.ranges}`)
		raw.low === undefined || (item.low = raw.low === null ? null : `${raw.low}`)
		
		return item;
	}
}

export class NameFrequencyViewModel {
	name: string;
	count: number;

	private static $build(raw) {
		const item = new NameFrequencyViewModel();
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.count === undefined || (item.count = raw.count === null ? null : +raw.count)
		
		return item;
	}
}

export class ResidentSummaryModel {
	birthday: Date;
	familyName: string;
	givenName: string;
	id: string;
	tag: string;

	private static $build(raw) {
		const item = new ResidentSummaryModel();
		raw.birthday === undefined || (item.birthday = raw.birthday ? new Date(raw.birthday) : null)
		raw.familyName === undefined || (item.familyName = raw.familyName === null ? null : `${raw.familyName}`)
		raw.givenName === undefined || (item.givenName = raw.givenName === null ? null : `${raw.givenName}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class ResidentViewModel {
	mainTenancy: TenancyViewModel;
	assessments: ResidentAssessmentViewModel[];
	workContracts: WorkContractEmploymentModel[];
	biography: string;
	birthday: Date;
	compassEconomic: number;
	compassSocial: number;
	familyName: string;
	givenName: string;
	id: string;
	tag: string;

	private static $build(raw) {
		const item = new ResidentViewModel();
		raw.mainTenancy === undefined || (item.mainTenancy = raw.mainTenancy ? TenancyViewModel["$build"](raw.mainTenancy) : null)
		raw.assessments === undefined || (item.assessments = raw.assessments ? raw.assessments.map(i => ResidentAssessmentViewModel["$build"](i)) : null)
		raw.workContracts === undefined || (item.workContracts = raw.workContracts ? raw.workContracts.map(i => WorkContractEmploymentModel["$build"](i)) : null)
		raw.biography === undefined || (item.biography = raw.biography === null ? null : `${raw.biography}`)
		raw.birthday === undefined || (item.birthday = raw.birthday ? new Date(raw.birthday) : null)
		raw.compassEconomic === undefined || (item.compassEconomic = raw.compassEconomic === null ? null : +raw.compassEconomic)
		raw.compassSocial === undefined || (item.compassSocial = raw.compassSocial === null ? null : +raw.compassSocial)
		raw.familyName === undefined || (item.familyName = raw.familyName === null ? null : `${raw.familyName}`)
		raw.givenName === undefined || (item.givenName = raw.givenName === null ? null : `${raw.givenName}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class ResidentAssessmentViewModel {
	parameter: ResidentAssessmentParameterViewModel;
	confidence: number;
	id: string;
	value: number;

	private static $build(raw) {
		const item = new ResidentAssessmentViewModel();
		raw.parameter === undefined || (item.parameter = raw.parameter ? ResidentAssessmentParameterViewModel["$build"](raw.parameter) : null)
		raw.confidence === undefined || (item.confidence = raw.confidence === null ? null : +raw.confidence)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.value === undefined || (item.value = raw.value === null ? null : +raw.value)
		
		return item;
	}
}

export class ResidentAssessmentParameterViewModel {
	high: string;
	id: string;
	low: string;
	name: string;
	prompt: string;

	private static $build(raw) {
		const item = new ResidentAssessmentParameterViewModel();
		raw.high === undefined || (item.high = raw.high === null ? null : `${raw.high}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.low === undefined || (item.low = raw.low === null ? null : `${raw.low}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.prompt === undefined || (item.prompt = raw.prompt === null ? null : `${raw.prompt}`)
		
		return item;
	}
}

export class ResidentAssessmentMatchViewModel {
	sourceResidentId: string;
	targetResidentId: string;
	sharedParameters: number;
	distance: number;
	targetResidentFamilyName: string;
	targetResidentTag: string;
	targetResidentGivenName: string;
	sourceResidentTag: string;
	sourceResidentGivenName: string;
	sourceResidentFamilyName: string;

	private static $build(raw) {
		const item = new ResidentAssessmentMatchViewModel();
		raw.sourceResidentId === undefined || (item.sourceResidentId = raw.sourceResidentId === null ? null : `${raw.sourceResidentId}`)
		raw.targetResidentId === undefined || (item.targetResidentId = raw.targetResidentId === null ? null : `${raw.targetResidentId}`)
		raw.sharedParameters === undefined || (item.sharedParameters = raw.sharedParameters === null ? null : +raw.sharedParameters)
		raw.distance === undefined || (item.distance = raw.distance === null ? null : +raw.distance)
		raw.targetResidentFamilyName === undefined || (item.targetResidentFamilyName = raw.targetResidentFamilyName === null ? null : `${raw.targetResidentFamilyName}`)
		raw.targetResidentTag === undefined || (item.targetResidentTag = raw.targetResidentTag === null ? null : `${raw.targetResidentTag}`)
		raw.targetResidentGivenName === undefined || (item.targetResidentGivenName = raw.targetResidentGivenName === null ? null : `${raw.targetResidentGivenName}`)
		raw.sourceResidentTag === undefined || (item.sourceResidentTag = raw.sourceResidentTag === null ? null : `${raw.sourceResidentTag}`)
		raw.sourceResidentGivenName === undefined || (item.sourceResidentGivenName = raw.sourceResidentGivenName === null ? null : `${raw.sourceResidentGivenName}`)
		raw.sourceResidentFamilyName === undefined || (item.sourceResidentFamilyName = raw.sourceResidentFamilyName === null ? null : `${raw.sourceResidentFamilyName}`)
		
		return item;
	}
}

export class ResidentRelationViewModel {
	initiator: ResidentSummaryModel;
	peer: ResidentSummaryModel;
	bonded: Date;
	conflict: string;
	connection: string;
	ended: Date;
	id: string;
	purpose: string;

	private static $build(raw) {
		const item = new ResidentRelationViewModel();
		raw.initiator === undefined || (item.initiator = raw.initiator ? ResidentSummaryModel["$build"](raw.initiator) : null)
		raw.peer === undefined || (item.peer = raw.peer ? ResidentSummaryModel["$build"](raw.peer) : null)
		raw.bonded === undefined || (item.bonded = raw.bonded ? new Date(raw.bonded) : null)
		raw.conflict === undefined || (item.conflict = raw.conflict === null ? null : `${raw.conflict}`)
		raw.connection === undefined || (item.connection = raw.connection === null ? null : `${raw.connection}`)
		raw.ended === undefined || (item.ended = raw.ended ? new Date(raw.ended) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.purpose === undefined || (item.purpose = raw.purpose === null ? null : `${raw.purpose}`)
		
		return item;
	}
}

export class DwellingViewModel {
	property: PropertySummaryModel;
	id: string;

	private static $build(raw) {
		const item = new DwellingViewModel();
		raw.property === undefined || (item.property = raw.property ? PropertySummaryModel["$build"](raw.property) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class TenancyViewModel {
	dwelling: DwellingViewModel;
	end: Date;
	id: string;
	start: Date;

	private static $build(raw) {
		const item = new TenancyViewModel();
		raw.dwelling === undefined || (item.dwelling = raw.dwelling ? DwellingViewModel["$build"](raw.dwelling) : null)
		raw.end === undefined || (item.end = raw.end ? new Date(raw.end) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.start === undefined || (item.start = raw.start ? new Date(raw.start) : null)
		
		return item;
	}
}

export class ResidentEventViewModel {
	id: string;
	timestamp: Date;
	action: string;
	detail: string;

	private static $build(raw) {
		const item = new ResidentEventViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.timestamp === undefined || (item.timestamp = raw.timestamp ? new Date(raw.timestamp) : null)
		raw.action === undefined || (item.action = raw.action === null ? null : `${raw.action}`)
		raw.detail === undefined || (item.detail = raw.detail === null ? null : `${raw.detail}`)
		
		return item;
	}
}

export class ResidentTickerModel {
	id: string;
	timestamp: Date;
	primaryResidentId: string;
	action: string;

	private static $build(raw) {
		const item = new ResidentTickerModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.timestamp === undefined || (item.timestamp = raw.timestamp ? new Date(raw.timestamp) : null)
		raw.primaryResidentId === undefined || (item.primaryResidentId = raw.primaryResidentId === null ? null : `${raw.primaryResidentId}`)
		raw.action === undefined || (item.action = raw.action === null ? null : `${raw.action}`)
		
		return item;
	}
}

export class AskViewModel {
	id: string;
	posted: Date;
	price: number;
	quantity: number;

	private static $build(raw) {
		const item = new AskViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.posted === undefined || (item.posted = raw.posted ? new Date(raw.posted) : null)
		raw.price === undefined || (item.price = raw.price === null ? null : +raw.price)
		raw.quantity === undefined || (item.quantity = raw.quantity === null ? null : +raw.quantity)
		
		return item;
	}
}

export class BidViewModel {
	id: string;
	posted: Date;
	price: number;
	quantity: number;

	private static $build(raw) {
		const item = new BidViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.posted === undefined || (item.posted = raw.posted ? new Date(raw.posted) : null)
		raw.price === undefined || (item.price = raw.price === null ? null : +raw.price)
		raw.quantity === undefined || (item.quantity = raw.quantity === null ? null : +raw.quantity)
		
		return item;
	}
}

export class CommoditySummaryModel {
	tradingUnit: TradingUnitViewModel;
	iconId: string;
	id: string;
	name: string;
	symbol: string;
	tag: string;

	private static $build(raw) {
		const item = new CommoditySummaryModel();
		raw.tradingUnit === undefined || (item.tradingUnit = raw.tradingUnit ? TradingUnitViewModel["$build"](raw.tradingUnit) : null)
		raw.iconId === undefined || (item.iconId = raw.iconId === null ? null : `${raw.iconId}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.symbol === undefined || (item.symbol = raw.symbol === null ? null : `${raw.symbol}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class CommodityCategorySummaryModel {
	id: string;
	name: string;

	private static $build(raw) {
		const item = new CommodityCategorySummaryModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class StockSeedRuleViewModel {
	parameter: ResidentAssessmentParameterViewModel;
	id: string;
	operation: StockSeedRuleOperation;
	parameterMaximum: number;
	parameterMinimum: number;
	property: StockSeedRuleProperty;
	valueMaximum: number;
	valueMinimum: number;

	private static $build(raw) {
		const item = new StockSeedRuleViewModel();
		raw.parameter === undefined || (item.parameter = raw.parameter ? ResidentAssessmentParameterViewModel["$build"](raw.parameter) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.operation === undefined || (item.operation = raw.operation)
		raw.parameterMaximum === undefined || (item.parameterMaximum = raw.parameterMaximum === null ? null : +raw.parameterMaximum)
		raw.parameterMinimum === undefined || (item.parameterMinimum = raw.parameterMinimum === null ? null : +raw.parameterMinimum)
		raw.property === undefined || (item.property = raw.property)
		raw.valueMaximum === undefined || (item.valueMaximum = raw.valueMaximum === null ? null : +raw.valueMaximum)
		raw.valueMinimum === undefined || (item.valueMinimum = raw.valueMinimum === null ? null : +raw.valueMinimum)
		
		return item;
	}
}

export class MarketCycleSummaryModel {
	closed: Date;
	id: string;
	opened: Date;
	riskAppetite: number;

	private static $build(raw) {
		const item = new MarketCycleSummaryModel();
		raw.closed === undefined || (item.closed = raw.closed ? new Date(raw.closed) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.opened === undefined || (item.opened = raw.opened ? new Date(raw.opened) : null)
		raw.riskAppetite === undefined || (item.riskAppetite = raw.riskAppetite === null ? null : +raw.riskAppetite)
		
		return item;
	}
}

export class CommodityRatingViewModel {
	commodity: CommoditySummaryModel;
	commercialDemand: number;
	commercialStockSize: number;
	id: string;
	price: number;
	retailDemand: number;
	retailStockSize: number;

	private static $build(raw) {
		const item = new CommodityRatingViewModel();
		raw.commodity === undefined || (item.commodity = raw.commodity ? CommoditySummaryModel["$build"](raw.commodity) : null)
		raw.commercialDemand === undefined || (item.commercialDemand = raw.commercialDemand === null ? null : +raw.commercialDemand)
		raw.commercialStockSize === undefined || (item.commercialStockSize = raw.commercialStockSize === null ? null : +raw.commercialStockSize)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.price === undefined || (item.price = raw.price === null ? null : +raw.price)
		raw.retailDemand === undefined || (item.retailDemand = raw.retailDemand === null ? null : +raw.retailDemand)
		raw.retailStockSize === undefined || (item.retailStockSize = raw.retailStockSize === null ? null : +raw.retailStockSize)
		
		return item;
	}
}

export class CommodityRatingChartModel {
	cycle: MarketCycleChartModel;
	commercialDemand: number;
	commercialStockSize: number;
	id: string;
	price: number;
	retailDemand: number;
	retailStockSize: number;

	private static $build(raw) {
		const item = new CommodityRatingChartModel();
		raw.cycle === undefined || (item.cycle = raw.cycle ? MarketCycleChartModel["$build"](raw.cycle) : null)
		raw.commercialDemand === undefined || (item.commercialDemand = raw.commercialDemand === null ? null : +raw.commercialDemand)
		raw.commercialStockSize === undefined || (item.commercialStockSize = raw.commercialStockSize === null ? null : +raw.commercialStockSize)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.price === undefined || (item.price = raw.price === null ? null : +raw.price)
		raw.retailDemand === undefined || (item.retailDemand = raw.retailDemand === null ? null : +raw.retailDemand)
		raw.retailStockSize === undefined || (item.retailStockSize = raw.retailStockSize === null ? null : +raw.retailStockSize)
		
		return item;
	}
}

export class MarketCycleChartModel {
	id: string;
	opened: Date;

	private static $build(raw) {
		const item = new MarketCycleChartModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.opened === undefined || (item.opened = raw.opened ? new Date(raw.opened) : null)
		
		return item;
	}
}

export class CommoditySheetViewModel {
	price: number;
	change: number;
	tag: string;
	name: string;
	unit: string;

	private static $build(raw) {
		const item = new CommoditySheetViewModel();
		raw.price === undefined || (item.price = raw.price === null ? null : +raw.price)
		raw.change === undefined || (item.change = raw.change === null ? null : +raw.change)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.unit === undefined || (item.unit = raw.unit === null ? null : `${raw.unit}`)
		
		return item;
	}
}

export class StockViewModel {
	commodity: CommoditySummaryModel;
	quantity: number;
	quality: number;
	source: string;

	private static $build(raw) {
		const item = new StockViewModel();
		raw.commodity === undefined || (item.commodity = raw.commodity ? CommoditySummaryModel["$build"](raw.commodity) : null)
		raw.quantity === undefined || (item.quantity = raw.quantity === null ? null : +raw.quantity)
		raw.quality === undefined || (item.quality = raw.quality === null ? null : +raw.quality)
		raw.source === undefined || (item.source = raw.source === null ? null : `${raw.source}`)
		
		return item;
	}
}

export class StockSeedViewModel {
	commodity: CommoditySummaryModel;
	quantity: number;
	sourceName: string;
	sourceQuantity: string;
	sourceReason: string;

	private static $build(raw) {
		const item = new StockSeedViewModel();
		raw.commodity === undefined || (item.commodity = raw.commodity ? CommoditySummaryModel["$build"](raw.commodity) : null)
		raw.quantity === undefined || (item.quantity = raw.quantity === null ? null : +raw.quantity)
		raw.sourceName === undefined || (item.sourceName = raw.sourceName === null ? null : `${raw.sourceName}`)
		raw.sourceQuantity === undefined || (item.sourceQuantity = raw.sourceQuantity === null ? null : `${raw.sourceQuantity}`)
		raw.sourceReason === undefined || (item.sourceReason = raw.sourceReason === null ? null : `${raw.sourceReason}`)
		
		return item;
	}
}

export class CommoditySymbolTickerViewModel {
	price: number;
	symbol: string;
	direction: string;

	private static $build(raw) {
		const item = new CommoditySymbolTickerViewModel();
		raw.price === undefined || (item.price = raw.price === null ? null : +raw.price)
		raw.symbol === undefined || (item.symbol = raw.symbol === null ? null : `${raw.symbol}`)
		raw.direction === undefined || (item.direction = raw.direction === null ? null : `${raw.direction}`)
		
		return item;
	}
}

export class TradingUnitViewModel {
	baseUnit: string;
	format: string;
	id: string;
	name: string;
	shorthands: string;
	whole: boolean;

	private static $build(raw) {
		const item = new TradingUnitViewModel();
		raw.baseUnit === undefined || (item.baseUnit = raw.baseUnit === null ? null : `${raw.baseUnit}`)
		raw.format === undefined || (item.format = raw.format === null ? null : `${raw.format}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.shorthands === undefined || (item.shorthands = raw.shorthands === null ? null : `${raw.shorthands}`)
		raw.whole === undefined || (item.whole = !!raw.whole)
		
		return item;
	}
}

export class MetricTagViewModel {
	id: string;
	tag: string;

	private static $build(raw) {
		const item = new MetricTagViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class MetricValueViewModel {
	elapsed: number;
	formatted: string;
	id: string;
	updated: Date;
	value: number;

	private static $build(raw) {
		const item = new MetricValueViewModel();
		raw.elapsed === undefined || (item.elapsed = raw.elapsed === null ? null : +raw.elapsed)
		raw.formatted === undefined || (item.formatted = raw.formatted === null ? null : `${raw.formatted}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.updated === undefined || (item.updated = raw.updated ? new Date(raw.updated) : null)
		raw.value === undefined || (item.value = raw.value === null ? null : +raw.value)
		
		return item;
	}
}

export class MilitaryUnitSummaryModel {
	banner: string;
	code: string;
	disbanded: Date;
	id: string;
	name: string;
	parentId: string;

	private static $build(raw) {
		const item = new MilitaryUnitSummaryModel();
		raw.banner === undefined || (item.banner = raw.banner === null ? null : `${raw.banner}`)
		raw.code === undefined || (item.code = raw.code === null ? null : `${raw.code}`)
		raw.disbanded === undefined || (item.disbanded = raw.disbanded ? new Date(raw.disbanded) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.parentId === undefined || (item.parentId = raw.parentId === null ? null : `${raw.parentId}`)
		
		return item;
	}
}

export class OracleProposalSummaryModel {
	id: string;
	lore: string;

	private static $build(raw) {
		const item = new OracleProposalSummaryModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.lore === undefined || (item.lore = raw.lore === null ? null : `${raw.lore}`)
		
		return item;
	}
}

export class PlanSummaryModel {
	author: LegalEntityViewModel;
	id: string;
	name: string;
	tag: string;

	private static $build(raw) {
		const item = new PlanSummaryModel();
		raw.author === undefined || (item.author = raw.author ? LegalEntityViewModel["$build"](raw.author) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class PlanShapeViewModel {
	archived: Date;
	closed: boolean;
	fill: string;
	id: string;
	label: string;
	path: string;
	stroke: string;

	private static $build(raw) {
		const item = new PlanShapeViewModel();
		raw.archived === undefined || (item.archived = raw.archived ? new Date(raw.archived) : null)
		raw.closed === undefined || (item.closed = !!raw.closed)
		raw.fill === undefined || (item.fill = raw.fill === null ? null : `${raw.fill}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.label === undefined || (item.label = raw.label === null ? null : `${raw.label}`)
		raw.path === undefined || (item.path = raw.path === null ? null : `${raw.path}`)
		raw.stroke === undefined || (item.stroke = raw.stroke === null ? null : `${raw.stroke}`)
		
		return item;
	}
}

export class BuildingShapeModel {
	boundary: string;
	id: string;

	private static $build(raw) {
		const item = new BuildingShapeModel();
		raw.boundary === undefined || (item.boundary = raw.boundary === null ? null : `${raw.boundary}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class MilitaryFacilityViewModel {
	property: PropertySummaryModel;
	unit: MilitaryUnitSummaryModel;
	closed: Date;
	id: string;
	name: string;
	opened: Date;

	private static $build(raw) {
		const item = new MilitaryFacilityViewModel();
		raw.property === undefined || (item.property = raw.property ? PropertySummaryModel["$build"](raw.property) : null)
		raw.unit === undefined || (item.unit = raw.unit ? MilitaryUnitSummaryModel["$build"](raw.unit) : null)
		raw.closed === undefined || (item.closed = raw.closed ? new Date(raw.closed) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.opened === undefined || (item.opened = raw.opened ? new Date(raw.opened) : null)
		
		return item;
	}
}

export class PlotBoundaryShapeModel {
	id: string;
	shape: string;

	private static $build(raw) {
		const item = new PlotBoundaryShapeModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.shape === undefined || (item.shape = raw.shape === null ? null : `${raw.shape}`)
		
		return item;
	}
}

export class ArticleNewstickerModel {
	id: string;
	published: Date;
	title: string;

	private static $build(raw) {
		const item = new ArticleNewstickerModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.published === undefined || (item.published = raw.published ? new Date(raw.published) : null)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class ArticlePreviewModel {
	images: ArticleImageViewModel[];
	oracleProposal: OracleProposalSummaryModel;
	publication: PublicationSummaryModel;
	body: string;
	id: string;
	published: Date;
	title: string;

	private static $build(raw) {
		const item = new ArticlePreviewModel();
		raw.images === undefined || (item.images = raw.images ? raw.images.map(i => ArticleImageViewModel["$build"](i)) : null)
		raw.oracleProposal === undefined || (item.oracleProposal = raw.oracleProposal ? OracleProposalSummaryModel["$build"](raw.oracleProposal) : null)
		raw.publication === undefined || (item.publication = raw.publication ? PublicationSummaryModel["$build"](raw.publication) : null)
		raw.body === undefined || (item.body = raw.body === null ? null : `${raw.body}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.published === undefined || (item.published = raw.published ? new Date(raw.published) : null)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class ArticleOpinionViewModel {
	author: ResidentSummaryModel;
	comment: string;
	commented: Date;
	id: string;

	private static $build(raw) {
		const item = new ArticleOpinionViewModel();
		raw.author === undefined || (item.author = raw.author ? ResidentSummaryModel["$build"](raw.author) : null)
		raw.comment === undefined || (item.comment = raw.comment === null ? null : `${raw.comment}`)
		raw.commented === undefined || (item.commented = raw.commented ? new Date(raw.commented) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class ArticleImageViewModel {
	caption: string;
	id: string;

	private static $build(raw) {
		const item = new ArticleImageViewModel();
		raw.caption === undefined || (item.caption = raw.caption === null ? null : `${raw.caption}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class DraftSummaryModel {
	publication: PublicationSummaryModel;
	draft: string;
	id: string;
	title: string;

	private static $build(raw) {
		const item = new DraftSummaryModel();
		raw.publication === undefined || (item.publication = raw.publication ? PublicationSummaryModel["$build"](raw.publication) : null)
		raw.draft === undefined || (item.draft = raw.draft === null ? null : `${raw.draft}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class DraftAnswerViewModel {
	content: string;
	id: string;
	orderIndex: number;

	private static $build(raw) {
		const item = new DraftAnswerViewModel();
		raw.content === undefined || (item.content = raw.content === null ? null : `${raw.content}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.orderIndex === undefined || (item.orderIndex = raw.orderIndex === null ? null : +raw.orderIndex)
		
		return item;
	}
}

export class DraftQuestionViewModel {
	answers: DraftAnswerViewModel[];
	answerId: string;
	detail: string;
	id: string;
	orderIndex: number;
	question: string;

	private static $build(raw) {
		const item = new DraftQuestionViewModel();
		raw.answers === undefined || (item.answers = raw.answers ? raw.answers.map(i => DraftAnswerViewModel["$build"](i)) : null)
		raw.answerId === undefined || (item.answerId = raw.answerId === null ? null : `${raw.answerId}`)
		raw.detail === undefined || (item.detail = raw.detail === null ? null : `${raw.detail}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.orderIndex === undefined || (item.orderIndex = raw.orderIndex === null ? null : +raw.orderIndex)
		raw.question === undefined || (item.question = raw.question === null ? null : `${raw.question}`)
		
		return item;
	}
}

export class PublicationSummaryModel {
	company: CompanySummaryModel;
	description: string;
	id: string;
	name: string;
	tag: string;

	private static $build(raw) {
		const item = new PublicationSummaryModel();
		raw.company === undefined || (item.company = raw.company ? CompanySummaryModel["$build"](raw.company) : null)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class ChatInteractionViewModel {
	containsInformationRequest: boolean;
	id: string;
	question: string;
	responded: Date;
	response: string;

	private static $build(raw) {
		const item = new ChatInteractionViewModel();
		raw.containsInformationRequest === undefined || (item.containsInformationRequest = !!raw.containsInformationRequest)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.question === undefined || (item.question = raw.question === null ? null : `${raw.question}`)
		raw.responded === undefined || (item.responded = raw.responded ? new Date(raw.responded) : null)
		raw.response === undefined || (item.response = raw.response === null ? null : `${raw.response}`)
		
		return item;
	}
}

export class QueuedTaskViewModel {
	name: string;
	urgent: boolean;
	usesWorker: boolean;
	enabled: boolean;
	running: boolean;
	nextRunAt: number;
	lastStartedAt: number;
	lastError: string;
	logs: string;

	private static $build(raw) {
		const item = new QueuedTaskViewModel();
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.urgent === undefined || (item.urgent = !!raw.urgent)
		raw.usesWorker === undefined || (item.usesWorker = !!raw.usesWorker)
		raw.enabled === undefined || (item.enabled = !!raw.enabled)
		raw.running === undefined || (item.running = !!raw.running)
		raw.nextRunAt === undefined || (item.nextRunAt = raw.nextRunAt === null ? null : +raw.nextRunAt)
		raw.lastStartedAt === undefined || (item.lastStartedAt = raw.lastStartedAt === null ? null : +raw.lastStartedAt)
		raw.lastError === undefined || (item.lastError = raw.lastError === null ? null : `${raw.lastError}`)
		raw.logs === undefined || (item.logs = raw.logs === null ? null : `${raw.logs}`)
		
		return item;
	}
}

export class AssetViewModel {
	id: string;
	name: string;
	value: number;

	private static $build(raw) {
		const item = new AssetViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.value === undefined || (item.value = raw.value === null ? null : +raw.value)
		
		return item;
	}
}

export class ValuationSummaryModel {
	id: string;
	price: number;

	private static $build(raw) {
		const item = new ValuationSummaryModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.price === undefined || (item.price = raw.price === null ? null : +raw.price)
		
		return item;
	}
}

export class TrafficAnalysisSampleViewModel {
	id: string;
	tag: string;
	givenName: string;
	familyName: string;
	purpose: string;
	path: string;

	private static $build(raw) {
		const item = new TrafficAnalysisSampleViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		raw.givenName === undefined || (item.givenName = raw.givenName === null ? null : `${raw.givenName}`)
		raw.familyName === undefined || (item.familyName = raw.familyName === null ? null : `${raw.familyName}`)
		raw.purpose === undefined || (item.purpose = raw.purpose === null ? null : `${raw.purpose}`)
		raw.path === undefined || (item.path = raw.path === null ? null : `${raw.path}`)
		
		return item;
	}
}

export class TrainStationExitViewModel {
	station: TrainStationViewModel;
	id: string;
	inbound: boolean;
	position: string;

	private static $build(raw) {
		const item = new TrainStationExitViewModel();
		raw.station === undefined || (item.station = raw.station ? TrainStationViewModel["$build"](raw.station) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.inbound === undefined || (item.inbound = !!raw.inbound)
		raw.position === undefined || (item.position = raw.position === null ? null : `${raw.position}`)
		
		return item;
	}
}

export class TrainRouteClassViewModel {
	id: string;
	name: string;
	stopDwellTimeSeconds: number;
	trainSpeedUnitsPerSecond: number;

	private static $build(raw) {
		const item = new TrainRouteClassViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.stopDwellTimeSeconds === undefined || (item.stopDwellTimeSeconds = raw.stopDwellTimeSeconds === null ? null : +raw.stopDwellTimeSeconds)
		raw.trainSpeedUnitsPerSecond === undefined || (item.trainSpeedUnitsPerSecond = raw.trainSpeedUnitsPerSecond === null ? null : +raw.trainSpeedUnitsPerSecond)
		
		return item;
	}
}

export class TrainRouteSummaryModel {
	class: TrainRouteClassViewModel;
	closed: Date;
	code: string;
	color: string;
	id: string;
	name: string;
	opened: Date;
	textColor: string;

	private static $build(raw) {
		const item = new TrainRouteSummaryModel();
		raw.class === undefined || (item.class = raw.class ? TrainRouteClassViewModel["$build"](raw.class) : null)
		raw.closed === undefined || (item.closed = raw.closed ? new Date(raw.closed) : null)
		raw.code === undefined || (item.code = raw.code === null ? null : `${raw.code}`)
		raw.color === undefined || (item.color = raw.color === null ? null : `${raw.color}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.opened === undefined || (item.opened = raw.opened ? new Date(raw.opened) : null)
		raw.textColor === undefined || (item.textColor = raw.textColor === null ? null : `${raw.textColor}`)
		
		return item;
	}
}

export class TrainRoutePathViewModel {
	id: string;
	path: string;

	private static $build(raw) {
		const item = new TrainRoutePathViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.path === undefined || (item.path = raw.path === null ? null : `${raw.path}`)
		
		return item;
	}
}

export class TrainStationViewModel {
	property: PropertySummaryModel;
	id: string;
	name: string;

	private static $build(raw) {
		const item = new TrainStationViewModel();
		raw.property === undefined || (item.property = raw.property ? PropertySummaryModel["$build"](raw.property) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class PropertyTrainStationViewModel {
	stops: StationTrainStopViewModel[];
	id: string;
	name: string;

	private static $build(raw) {
		const item = new PropertyTrainStationViewModel();
		raw.stops === undefined || (item.stops = raw.stops ? raw.stops.map(i => StationTrainStopViewModel["$build"](i)) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class TrainStopViewModel {
	closed: Date;
	id: string;
	name: string;
	opened: Date;
	stationId: string;
	trackPosition: string;

	private static $build(raw) {
		const item = new TrainStopViewModel();
		raw.closed === undefined || (item.closed = raw.closed ? new Date(raw.closed) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.opened === undefined || (item.opened = raw.opened ? new Date(raw.opened) : null)
		raw.stationId === undefined || (item.stationId = raw.stationId === null ? null : `${raw.stationId}`)
		raw.trackPosition === undefined || (item.trackPosition = raw.trackPosition === null ? null : `${raw.trackPosition}`)
		
		return item;
	}
}

export class StationTrainStopViewModel {
	route: TrainRouteViewModel;
	closed: Date;
	downPlatform: string;
	id: string;
	name: string;
	opened: Date;
	upPlatform: string;

	private static $build(raw) {
		const item = new StationTrainStopViewModel();
		raw.route === undefined || (item.route = raw.route ? TrainRouteViewModel["$build"](raw.route) : null)
		raw.closed === undefined || (item.closed = raw.closed ? new Date(raw.closed) : null)
		raw.downPlatform === undefined || (item.downPlatform = raw.downPlatform === null ? null : `${raw.downPlatform}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.opened === undefined || (item.opened = raw.opened ? new Date(raw.opened) : null)
		raw.upPlatform === undefined || (item.upPlatform = raw.upPlatform === null ? null : `${raw.upPlatform}`)
		
		return item;
	}
}

export class BillViewModel {
	honestiums: HonestiumViewModel[];
	scope: DistrictViewModel;
	certified: Date;
	description: string;
	id: string;
	pro: boolean;
	summary: string;
	tag: string;
	title: string;

	private static $build(raw) {
		const item = new BillViewModel();
		raw.honestiums === undefined || (item.honestiums = raw.honestiums ? raw.honestiums.map(i => HonestiumViewModel["$build"](i)) : null)
		raw.scope === undefined || (item.scope = raw.scope ? DistrictViewModel["$build"](raw.scope) : null)
		raw.certified === undefined || (item.certified = raw.certified ? new Date(raw.certified) : null)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.pro === undefined || (item.pro = !!raw.pro)
		raw.summary === undefined || (item.summary = raw.summary === null ? null : `${raw.summary}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class HonestiumViewModel {
	answer: string;
	answered: Date;
	id: string;
	pro: boolean;
	question: string;

	private static $build(raw) {
		const item = new HonestiumViewModel();
		raw.answer === undefined || (item.answer = raw.answer === null ? null : `${raw.answer}`)
		raw.answered === undefined || (item.answered = raw.answered ? new Date(raw.answered) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.pro === undefined || (item.pro = !!raw.pro)
		raw.question === undefined || (item.question = raw.question === null ? null : `${raw.question}`)
		
		return item;
	}
}

export class DistrictSummaryModel {
	id: string;
	includeInMinimap: boolean;
	name: string;

	private static $build(raw) {
		const item = new DistrictSummaryModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.includeInMinimap === undefined || (item.includeInMinimap = !!raw.includeInMinimap)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class OpenHonestiumViewModel {
	bill: BillViewModel;
	answer: string;
	id: string;
	pro: boolean;
	question: string;

	private static $build(raw) {
		const item = new OpenHonestiumViewModel();
		raw.bill === undefined || (item.bill = raw.bill ? BillViewModel["$build"](raw.bill) : null)
		raw.answer === undefined || (item.answer = raw.answer === null ? null : `${raw.answer}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.pro === undefined || (item.pro = !!raw.pro)
		raw.question === undefined || (item.question = raw.question === null ? null : `${raw.question}`)
		
		return item;
	}
}

export class VoteViewModel {
	id: string;
	pro: boolean;
	reason: string;
	submitted: Date;

	private static $build(raw) {
		const item = new VoteViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.pro === undefined || (item.pro = !!raw.pro)
		raw.reason === undefined || (item.reason = raw.reason === null ? null : `${raw.reason}`)
		raw.submitted === undefined || (item.submitted = raw.submitted ? new Date(raw.submitted) : null)
		
		return item;
	}
}

export class VoteTickerViewModel {
	pro: boolean;
	submitted: Date;

	private static $build(raw) {
		const item = new VoteTickerViewModel();
		raw.pro === undefined || (item.pro = !!raw.pro)
		raw.submitted === undefined || (item.submitted = raw.submitted ? new Date(raw.submitted) : null)
		
		return item;
	}
}

export class LoreSummaryViewModel {
	facts: string;
	id: string;
	source: string;
	timestamp: Date;
	title: string;

	private static $build(raw) {
		const item = new LoreSummaryViewModel();
		raw.facts === undefined || (item.facts = raw.facts === null ? null : `${raw.facts}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.source === undefined || (item.source = raw.source === null ? null : `${raw.source}`)
		raw.timestamp === undefined || (item.timestamp = raw.timestamp ? new Date(raw.timestamp) : null)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class LoreProposalViewModel {
	context: string;
	id: string;
	title: string;
	valid: boolean;
	validation: string;

	private static $build(raw) {
		const item = new LoreProposalViewModel();
		raw.context === undefined || (item.context = raw.context === null ? null : `${raw.context}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		raw.valid === undefined || (item.valid = !!raw.valid)
		raw.validation === undefined || (item.validation = raw.validation === null ? null : `${raw.validation}`)
		
		return item;
	}
}

export class LoreQueryViewModel {
	sources: LoreQuerySourceViewModel[];
	answer: string;
	id: string;
	question: string;

	private static $build(raw) {
		const item = new LoreQueryViewModel();
		raw.sources === undefined || (item.sources = raw.sources ? raw.sources.map(i => LoreQuerySourceViewModel["$build"](i)) : null)
		raw.answer === undefined || (item.answer = raw.answer === null ? null : `${raw.answer}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.question === undefined || (item.question = raw.question === null ? null : `${raw.question}`)
		
		return item;
	}
}

export class LoreQuerySourceViewModel {
	lore: LoreSummaryViewModel;
	id: string;
	relation: string;

	private static $build(raw) {
		const item = new LoreQuerySourceViewModel();
		raw.lore === undefined || (item.lore = raw.lore ? LoreSummaryViewModel["$build"](raw.lore) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.relation === undefined || (item.relation = raw.relation === null ? null : `${raw.relation}`)
		
		return item;
	}
}

export class CompanyViewModel {
	offices: OfficeSummaryModel[];
	banner: string;
	created: Date;
	description: string;
	id: string;
	incorporated: Date;
	name: string;
	purpose: string;
	tag: string;
	type: CompanyType;

	private static $build(raw) {
		const item = new CompanyViewModel();
		raw.offices === undefined || (item.offices = raw.offices ? raw.offices.map(i => OfficeSummaryModel["$build"](i)) : null)
		raw.banner === undefined || (item.banner = raw.banner === null ? null : `${raw.banner}`)
		raw.created === undefined || (item.created = raw.created ? new Date(raw.created) : null)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.incorporated === undefined || (item.incorporated = raw.incorporated ? new Date(raw.incorporated) : null)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.purpose === undefined || (item.purpose = raw.purpose === null ? null : `${raw.purpose}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		raw.type === undefined || (item.type = raw.type)
		
		return item;
	}
}

export class OfficeViewModel {
	company: CompanySummaryModel;
	capacityGrants: OfficeCapacityViewModel[];
	workOffers: WorkOfferSummaryModel[];
	property: PropertySummaryModel;
	id: string;
	name: string;

	private static $build(raw) {
		const item = new OfficeViewModel();
		raw.company === undefined || (item.company = raw.company ? CompanySummaryModel["$build"](raw.company) : null)
		raw.capacityGrants === undefined || (item.capacityGrants = raw.capacityGrants ? raw.capacityGrants.map(i => OfficeCapacityViewModel["$build"](i)) : null)
		raw.workOffers === undefined || (item.workOffers = raw.workOffers ? raw.workOffers.map(i => WorkOfferSummaryModel["$build"](i)) : null)
		raw.property === undefined || (item.property = raw.property ? PropertySummaryModel["$build"](raw.property) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class OfficeEmployeeModel {
	company: CompanySummaryModel;
	property: PropertySummaryModel;
	id: string;
	name: string;

	private static $build(raw) {
		const item = new OfficeEmployeeModel();
		raw.company === undefined || (item.company = raw.company ? CompanySummaryModel["$build"](raw.company) : null)
		raw.property === undefined || (item.property = raw.property ? PropertySummaryModel["$build"](raw.property) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class WorkOfferEmplymentModel {
	office: OfficeEmployeeModel;
	closed: Date;
	count: number;
	id: string;
	title: string;

	private static $build(raw) {
		const item = new WorkOfferEmplymentModel();
		raw.office === undefined || (item.office = raw.office ? OfficeEmployeeModel["$build"](raw.office) : null)
		raw.closed === undefined || (item.closed = raw.closed ? new Date(raw.closed) : null)
		raw.count === undefined || (item.count = raw.count === null ? null : +raw.count)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class WorkOfferViewModel {
	workContracts: WorkContractViewModel[];
	office: OfficeViewModel;
	closed: Date;
	count: number;
	dailySalary: number;
	id: string;
	offered: Date;
	task: string;
	title: string;

	private static $build(raw) {
		const item = new WorkOfferViewModel();
		raw.workContracts === undefined || (item.workContracts = raw.workContracts ? raw.workContracts.map(i => WorkContractViewModel["$build"](i)) : null)
		raw.office === undefined || (item.office = raw.office ? OfficeViewModel["$build"](raw.office) : null)
		raw.closed === undefined || (item.closed = raw.closed ? new Date(raw.closed) : null)
		raw.count === undefined || (item.count = raw.count === null ? null : +raw.count)
		raw.dailySalary === undefined || (item.dailySalary = raw.dailySalary === null ? null : +raw.dailySalary)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.offered === undefined || (item.offered = raw.offered ? new Date(raw.offered) : null)
		raw.task === undefined || (item.task = raw.task === null ? null : `${raw.task}`)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class WorkContractViewModel {
	worker: ResidentSummaryModel;
	canceled: Date;
	dailySalary: number;
	id: string;
	match: string;
	signed: Date;

	private static $build(raw) {
		const item = new WorkContractViewModel();
		raw.worker === undefined || (item.worker = raw.worker ? ResidentSummaryModel["$build"](raw.worker) : null)
		raw.canceled === undefined || (item.canceled = raw.canceled ? new Date(raw.canceled) : null)
		raw.dailySalary === undefined || (item.dailySalary = raw.dailySalary === null ? null : +raw.dailySalary)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.match === undefined || (item.match = raw.match === null ? null : `${raw.match}`)
		raw.signed === undefined || (item.signed = raw.signed ? new Date(raw.signed) : null)
		
		return item;
	}
}

export class WorkContractEmploymentModel {
	offer: WorkOfferEmplymentModel;
	canceled: Date;
	dailySalary: number;
	id: string;
	signed: Date;

	private static $build(raw) {
		const item = new WorkContractEmploymentModel();
		raw.offer === undefined || (item.offer = raw.offer ? WorkOfferEmplymentModel["$build"](raw.offer) : null)
		raw.canceled === undefined || (item.canceled = raw.canceled ? new Date(raw.canceled) : null)
		raw.dailySalary === undefined || (item.dailySalary = raw.dailySalary === null ? null : +raw.dailySalary)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.signed === undefined || (item.signed = raw.signed ? new Date(raw.signed) : null)
		
		return item;
	}
}

export class BoroughBoundarySummaryModel {
	changeComment: string;
	created: Date;
	id: string;
	shape: string;

	private static $build(raw) {
		const item = new BoroughBoundarySummaryModel();
		raw.changeComment === undefined || (item.changeComment = raw.changeComment === null ? null : `${raw.changeComment}`)
		raw.created === undefined || (item.created = raw.created ? new Date(raw.created) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.shape === undefined || (item.shape = raw.shape === null ? null : `${raw.shape}`)
		
		return item;
	}
}

export class EpochViewModel {
	description: string;
	end: Date;
	id: string;
	name: string;
	offset: number;
	rate: number;
	start: Date;

	private static $build(raw) {
		const item = new EpochViewModel();
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.end === undefined || (item.end = raw.end ? new Date(raw.end) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.offset === undefined || (item.offset = raw.offset === null ? null : +raw.offset)
		raw.rate === undefined || (item.rate = raw.rate === null ? null : +raw.rate)
		raw.start === undefined || (item.start = raw.start ? new Date(raw.start) : null)
		
		return item;
	}
}

export class ItemContextViewModel {
	links: ItemContextLinkViewModel[];
	id: string;
	itemId: string;
	name: string;
	summary: string;
	tagline: string;
	updated: Date;

	private static $build(raw) {
		const item = new ItemContextViewModel();
		raw.links === undefined || (item.links = raw.links ? raw.links.map(i => ItemContextLinkViewModel["$build"](i)) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.itemId === undefined || (item.itemId = raw.itemId === null ? null : `${raw.itemId}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.summary === undefined || (item.summary = raw.summary === null ? null : `${raw.summary}`)
		raw.tagline === undefined || (item.tagline = raw.tagline === null ? null : `${raw.tagline}`)
		raw.updated === undefined || (item.updated = raw.updated ? new Date(raw.updated) : null)
		
		return item;
	}
}

export class ItemContextBacklinkViewModel {
	source: ItemContextSummaryModel;
	target: ItemContextSummaryModel;
	connection: string;
	id: string;

	private static $build(raw) {
		const item = new ItemContextBacklinkViewModel();
		raw.source === undefined || (item.source = raw.source ? ItemContextSummaryModel["$build"](raw.source) : null)
		raw.target === undefined || (item.target = raw.target ? ItemContextSummaryModel["$build"](raw.target) : null)
		raw.connection === undefined || (item.connection = raw.connection === null ? null : `${raw.connection}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		
		return item;
	}
}

export class LawHouseSessionViewModel {
	scope: DistrictViewModel;
	protocol: LawHouseSessionProtocolViewModel[];
	sessionaries: LawHouseSessionaryViewModel[];
	ended: Date;
	id: string;
	started: Date;

	private static $build(raw) {
		const item = new LawHouseSessionViewModel();
		raw.scope === undefined || (item.scope = raw.scope ? DistrictViewModel["$build"](raw.scope) : null)
		raw.protocol === undefined || (item.protocol = raw.protocol ? raw.protocol.map(i => LawHouseSessionProtocolViewModel["$build"](i)) : null)
		raw.sessionaries === undefined || (item.sessionaries = raw.sessionaries ? raw.sessionaries.map(i => LawHouseSessionaryViewModel["$build"](i)) : null)
		raw.ended === undefined || (item.ended = raw.ended ? new Date(raw.ended) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.started === undefined || (item.started = raw.started ? new Date(raw.started) : null)
		
		return item;
	}
}

export class CommodityAskViewModel {
	asker: LegalEntityViewModel;
	id: string;
	posted: Date;
	price: number;
	quantity: number;

	private static $build(raw) {
		const item = new CommodityAskViewModel();
		raw.asker === undefined || (item.asker = raw.asker ? LegalEntityViewModel["$build"](raw.asker) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.posted === undefined || (item.posted = raw.posted ? new Date(raw.posted) : null)
		raw.price === undefined || (item.price = raw.price === null ? null : +raw.price)
		raw.quantity === undefined || (item.quantity = raw.quantity === null ? null : +raw.quantity)
		
		return item;
	}
}

export class TraderAskViewModel {
	commodity: CommoditySummaryModel;
	id: string;
	posted: Date;
	price: number;
	quantity: number;

	private static $build(raw) {
		const item = new TraderAskViewModel();
		raw.commodity === undefined || (item.commodity = raw.commodity ? CommoditySummaryModel["$build"](raw.commodity) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.posted === undefined || (item.posted = raw.posted ? new Date(raw.posted) : null)
		raw.price === undefined || (item.price = raw.price === null ? null : +raw.price)
		raw.quantity === undefined || (item.quantity = raw.quantity === null ? null : +raw.quantity)
		
		return item;
	}
}

export class CommodityBidViewModel {
	bidder: LegalEntityViewModel;
	id: string;
	posted: Date;
	price: number;
	quantity: number;

	private static $build(raw) {
		const item = new CommodityBidViewModel();
		raw.bidder === undefined || (item.bidder = raw.bidder ? LegalEntityViewModel["$build"](raw.bidder) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.posted === undefined || (item.posted = raw.posted ? new Date(raw.posted) : null)
		raw.price === undefined || (item.price = raw.price === null ? null : +raw.price)
		raw.quantity === undefined || (item.quantity = raw.quantity === null ? null : +raw.quantity)
		
		return item;
	}
}

export class TraderBidViewModel {
	commodity: CommoditySummaryModel;
	id: string;
	posted: Date;
	price: number;
	quantity: number;

	private static $build(raw) {
		const item = new TraderBidViewModel();
		raw.commodity === undefined || (item.commodity = raw.commodity ? CommoditySummaryModel["$build"](raw.commodity) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.posted === undefined || (item.posted = raw.posted ? new Date(raw.posted) : null)
		raw.price === undefined || (item.price = raw.price === null ? null : +raw.price)
		raw.quantity === undefined || (item.quantity = raw.quantity === null ? null : +raw.quantity)
		
		return item;
	}
}

export class CommodityViewModel {
	category: CommodityCategorySummaryModel;
	asks: CommodityAskViewModel[];
	bids: CommodityBidViewModel[];
	stockSeedRules: StockSeedRuleViewModel[];
	tradingUnit: TradingUnitViewModel;
	activeResidentialDemandId: string;
	description: string;
	iconId: string;
	id: string;
	innovated: Date;
	name: string;
	symbol: string;
	tag: string;
	tradingUnitCommercialBaseline: number;
	tradingUnitRetailBaseline: number;

	private static $build(raw) {
		const item = new CommodityViewModel();
		raw.category === undefined || (item.category = raw.category ? CommodityCategorySummaryModel["$build"](raw.category) : null)
		raw.asks === undefined || (item.asks = raw.asks ? raw.asks.map(i => CommodityAskViewModel["$build"](i)) : null)
		raw.bids === undefined || (item.bids = raw.bids ? raw.bids.map(i => CommodityBidViewModel["$build"](i)) : null)
		raw.stockSeedRules === undefined || (item.stockSeedRules = raw.stockSeedRules ? raw.stockSeedRules.map(i => StockSeedRuleViewModel["$build"](i)) : null)
		raw.tradingUnit === undefined || (item.tradingUnit = raw.tradingUnit ? TradingUnitViewModel["$build"](raw.tradingUnit) : null)
		raw.activeResidentialDemandId === undefined || (item.activeResidentialDemandId = raw.activeResidentialDemandId === null ? null : `${raw.activeResidentialDemandId}`)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.iconId === undefined || (item.iconId = raw.iconId === null ? null : `${raw.iconId}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.innovated === undefined || (item.innovated = raw.innovated ? new Date(raw.innovated) : null)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.symbol === undefined || (item.symbol = raw.symbol === null ? null : `${raw.symbol}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		raw.tradingUnitCommercialBaseline === undefined || (item.tradingUnitCommercialBaseline = raw.tradingUnitCommercialBaseline === null ? null : +raw.tradingUnitCommercialBaseline)
		raw.tradingUnitRetailBaseline === undefined || (item.tradingUnitRetailBaseline = raw.tradingUnitRetailBaseline === null ? null : +raw.tradingUnitRetailBaseline)
		
		return item;
	}
}

export class MarketCycleViewModel {
	closed: Date;
	context: string;
	id: string;
	opened: Date;
	riskAppetite: number;

	private static $build(raw) {
		const item = new MarketCycleViewModel();
		raw.closed === undefined || (item.closed = raw.closed ? new Date(raw.closed) : null)
		raw.context === undefined || (item.context = raw.context === null ? null : `${raw.context}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.opened === undefined || (item.opened = raw.opened ? new Date(raw.opened) : null)
		raw.riskAppetite === undefined || (item.riskAppetite = raw.riskAppetite === null ? null : +raw.riskAppetite)
		
		return item;
	}
}

export class MetricViewModel {
	description: string;
	id: string;
	name: string;
	tag: string;

	private static $build(raw) {
		const item = new MetricViewModel();
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class MetricListValueViewModel {
	metric: MetricTagViewModel;
	elapsed: number;
	formatted: string;
	id: string;
	updated: Date;
	value: number;

	private static $build(raw) {
		const item = new MetricListValueViewModel();
		raw.metric === undefined || (item.metric = raw.metric ? MetricTagViewModel["$build"](raw.metric) : null)
		raw.elapsed === undefined || (item.elapsed = raw.elapsed === null ? null : +raw.elapsed)
		raw.formatted === undefined || (item.formatted = raw.formatted === null ? null : `${raw.formatted}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.updated === undefined || (item.updated = raw.updated ? new Date(raw.updated) : null)
		raw.value === undefined || (item.value = raw.value === null ? null : +raw.value)
		
		return item;
	}
}

export class MilitaryUnitViewModel {
	parent: MilitaryUnitSummaryModel;
	subunits: MilitaryUnitSummaryModel[];
	facilities: MilitaryFacilityViewModel[];
	banner: string;
	code: string;
	created: Date;
	description: string;
	disbanded: Date;
	id: string;
	name: string;
	parentId: string;

	private static $build(raw) {
		const item = new MilitaryUnitViewModel();
		raw.parent === undefined || (item.parent = raw.parent ? MilitaryUnitSummaryModel["$build"](raw.parent) : null)
		raw.subunits === undefined || (item.subunits = raw.subunits ? raw.subunits.map(i => MilitaryUnitSummaryModel["$build"](i)) : null)
		raw.facilities === undefined || (item.facilities = raw.facilities ? raw.facilities.map(i => MilitaryFacilityViewModel["$build"](i)) : null)
		raw.banner === undefined || (item.banner = raw.banner === null ? null : `${raw.banner}`)
		raw.code === undefined || (item.code = raw.code === null ? null : `${raw.code}`)
		raw.created === undefined || (item.created = raw.created ? new Date(raw.created) : null)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.disbanded === undefined || (item.disbanded = raw.disbanded ? new Date(raw.disbanded) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.parentId === undefined || (item.parentId = raw.parentId === null ? null : `${raw.parentId}`)
		
		return item;
	}
}

export class OracleProposalViewModel {
	entity: LegalEntityViewModel;
	id: string;
	lore: string;

	private static $build(raw) {
		const item = new OracleProposalViewModel();
		raw.entity === undefined || (item.entity = raw.entity ? LegalEntityViewModel["$build"](raw.entity) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.lore === undefined || (item.lore = raw.lore === null ? null : `${raw.lore}`)
		
		return item;
	}
}

export class PlanViewModel {
	author: LegalEntityViewModel;
	shapes: PlanShapeViewModel[];
	description: string;
	id: string;
	name: string;
	tag: string;

	private static $build(raw) {
		const item = new PlanViewModel();
		raw.author === undefined || (item.author = raw.author ? LegalEntityViewModel["$build"](raw.author) : null)
		raw.shapes === undefined || (item.shapes = raw.shapes ? raw.shapes.map(i => PlanShapeViewModel["$build"](i)) : null)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class BuildingSummaryModel {
	archived: Date;
	boundary: string;
	created: Date;
	id: string;
	name: string;

	private static $build(raw) {
		const item = new BuildingSummaryModel();
		raw.archived === undefined || (item.archived = raw.archived ? new Date(raw.archived) : null)
		raw.boundary === undefined || (item.boundary = raw.boundary === null ? null : `${raw.boundary}`)
		raw.created === undefined || (item.created = raw.created ? new Date(raw.created) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		
		return item;
	}
}

export class PlotBoundarySummaryModel {
	changeComment: string;
	created: Date;
	id: string;
	shape: string;

	private static $build(raw) {
		const item = new PlotBoundarySummaryModel();
		raw.changeComment === undefined || (item.changeComment = raw.changeComment === null ? null : `${raw.changeComment}`)
		raw.created === undefined || (item.created = raw.created ? new Date(raw.created) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.shape === undefined || (item.shape = raw.shape === null ? null : `${raw.shape}`)
		
		return item;
	}
}

export class ArticleViewModel {
	images: ArticleImageViewModel[];
	opinions: ArticleOpinionViewModel[];
	oracleProposal: OracleProposalSummaryModel;
	publication: PublicationSummaryModel;
	body: string;
	id: string;
	published: Date;
	title: string;

	private static $build(raw) {
		const item = new ArticleViewModel();
		raw.images === undefined || (item.images = raw.images ? raw.images.map(i => ArticleImageViewModel["$build"](i)) : null)
		raw.opinions === undefined || (item.opinions = raw.opinions ? raw.opinions.map(i => ArticleOpinionViewModel["$build"](i)) : null)
		raw.oracleProposal === undefined || (item.oracleProposal = raw.oracleProposal ? OracleProposalSummaryModel["$build"](raw.oracleProposal) : null)
		raw.publication === undefined || (item.publication = raw.publication ? PublicationSummaryModel["$build"](raw.publication) : null)
		raw.body === undefined || (item.body = raw.body === null ? null : `${raw.body}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.published === undefined || (item.published = raw.published ? new Date(raw.published) : null)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class DraftReviewViewModel {
	draftQuestions: DraftQuestionViewModel[];
	publication: PublicationSummaryModel;
	draft: string;
	id: string;
	interpreted: Date;
	published: Date;
	title: string;

	private static $build(raw) {
		const item = new DraftReviewViewModel();
		raw.draftQuestions === undefined || (item.draftQuestions = raw.draftQuestions ? raw.draftQuestions.map(i => DraftQuestionViewModel["$build"](i)) : null)
		raw.publication === undefined || (item.publication = raw.publication ? PublicationSummaryModel["$build"](raw.publication) : null)
		raw.draft === undefined || (item.draft = raw.draft === null ? null : `${raw.draft}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.interpreted === undefined || (item.interpreted = raw.interpreted ? new Date(raw.interpreted) : null)
		raw.published === undefined || (item.published = raw.published ? new Date(raw.published) : null)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class PublicationViewModel {
	company: CompanySummaryModel;
	articles: ArticlePreviewModel[];
	description: string;
	id: string;
	incorporation: Date;
	name: string;
	tag: string;

	private static $build(raw) {
		const item = new PublicationViewModel();
		raw.company === undefined || (item.company = raw.company ? CompanySummaryModel["$build"](raw.company) : null)
		raw.articles === undefined || (item.articles = raw.articles ? raw.articles.map(i => ArticlePreviewModel["$build"](i)) : null)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.incorporation === undefined || (item.incorporation = raw.incorporation ? new Date(raw.incorporation) : null)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.tag === undefined || (item.tag = raw.tag === null ? null : `${raw.tag}`)
		
		return item;
	}
}

export class ValuationViewModel {
	issuer: LegalEntityViewModel;
	description: string;
	estimated: Date;
	id: string;
	item: string;
	price: number;

	private static $build(raw) {
		const item = new ValuationViewModel();
		raw.issuer === undefined || (item.issuer = raw.issuer ? LegalEntityViewModel["$build"](raw.issuer) : null)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.estimated === undefined || (item.estimated = raw.estimated ? new Date(raw.estimated) : null)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.item === undefined || (item.item = raw.item === null ? null : `${raw.item}`)
		raw.price === undefined || (item.price = raw.price === null ? null : +raw.price)
		
		return item;
	}
}

export class TrainRouteViewModel {
	activePath: TrainRoutePathViewModel;
	class: TrainRouteClassViewModel;
	operator: LegalEntityViewModel;
	stops: TrainStopViewModel[];
	closed: Date;
	code: string;
	color: string;
	description: string;
	id: string;
	looping: boolean;
	name: string;
	opened: Date;
	textColor: string;

	private static $build(raw) {
		const item = new TrainRouteViewModel();
		raw.activePath === undefined || (item.activePath = raw.activePath ? TrainRoutePathViewModel["$build"](raw.activePath) : null)
		raw.class === undefined || (item.class = raw.class ? TrainRouteClassViewModel["$build"](raw.class) : null)
		raw.operator === undefined || (item.operator = raw.operator ? LegalEntityViewModel["$build"](raw.operator) : null)
		raw.stops === undefined || (item.stops = raw.stops ? raw.stops.map(i => TrainStopViewModel["$build"](i)) : null)
		raw.closed === undefined || (item.closed = raw.closed ? new Date(raw.closed) : null)
		raw.code === undefined || (item.code = raw.code === null ? null : `${raw.code}`)
		raw.color === undefined || (item.color = raw.color === null ? null : `${raw.color}`)
		raw.description === undefined || (item.description = raw.description === null ? null : `${raw.description}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.looping === undefined || (item.looping = !!raw.looping)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.opened === undefined || (item.opened = raw.opened ? new Date(raw.opened) : null)
		raw.textColor === undefined || (item.textColor = raw.textColor === null ? null : `${raw.textColor}`)
		
		return item;
	}
}

export class DistrictViewModel {
	id: string;
	includeInMinimap: boolean;
	name: string;
	parentId: string;

	private static $build(raw) {
		const item = new DistrictViewModel();
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.includeInMinimap === undefined || (item.includeInMinimap = !!raw.includeInMinimap)
		raw.name === undefined || (item.name = raw.name === null ? null : `${raw.name}`)
		raw.parentId === undefined || (item.parentId = raw.parentId === null ? null : `${raw.parentId}`)
		
		return item;
	}
}

export class LoreViewModel {
	context: string;
	facts: string;
	id: string;
	source: string;
	timestamp: Date;
	title: string;

	private static $build(raw) {
		const item = new LoreViewModel();
		raw.context === undefined || (item.context = raw.context === null ? null : `${raw.context}`)
		raw.facts === undefined || (item.facts = raw.facts === null ? null : `${raw.facts}`)
		raw.id === undefined || (item.id = raw.id === null ? null : `${raw.id}`)
		raw.source === undefined || (item.source = raw.source === null ? null : `${raw.source}`)
		raw.timestamp === undefined || (item.timestamp = raw.timestamp ? new Date(raw.timestamp) : null)
		raw.title === undefined || (item.title = raw.title === null ? null : `${raw.title}`)
		
		return item;
	}
}

export class Service {
	static baseUrl = "";

	static toURL(request) {
		return `${this.baseUrl}${request}`;
	}
	
	static stringify(object) {
		if (Array.isArray(object)) {
			return '[' + object.map(item => this.stringify(item)).join(',') + ']';
		}
	
		return JSON.stringify(object, (key, value) => {
			if (value instanceof Date) {
				return value.toISOString();
			}
			
			if (value === null) {
				return null;
			}
			
			if (typeof value === 'object' && key !== '') {
				if (value && 'id' in value) {
					return {
						id: value.id
					};
				}
			
				return undefined;
			}
			
			return value;
		});
	}
}

export class MapService {
	async reviewNext(): Promise<PropertyViewModel> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("BkMD4zdnRzMTk1N3N0M3hsc3E3MHFwNz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : PropertyViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getBoroughs(): Promise<Array<BoroughViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("R2M2Z2Yjx4aGM4MzR1ZzcxdjI5Zzprbm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : BoroughViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getProperties(page: number): Promise<Array<PropertyOverviewModel>> {
		const $data = new FormData();
		$data.append("IxYWZhMjR6Y3cwM2Q1cGRpb3A4YzFqaW", Service.stringify(page))

		return await fetch(Service.toURL("h1cnYwOHM0amNneXFtbHQ2M3NvYTU1am"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : PropertyOverviewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getStreets(): Promise<Array<StreetViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("k1M2B2amlvbmR4OGRvcnJ2Zn55OGcybG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : StreetViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getWaterBodies(): Promise<Array<WaterBodyViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("luMjgwbmc0MDFmNGEzZDNkbDcxOH04NG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : WaterBodyViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getBridges(): Promise<Array<BridgeViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("k3M2I0czloYWQzZT93N3pzemFzaGRiaW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : BridgeViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getLastChangeLocation(): Promise<string> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("YzdX1xaXlicD5la2kycXdvZ3dyYm03bz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getHistory(): Promise<Array<HistoryEntryViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("oyOTdvb2V4aXw3eHhsNXdyZnp4aGk1bD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : HistoryEntryViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getTubes(): Promise<Array<number>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("MwNT15bTI5ZDNubmZ5dW96Nj9qeGVwd3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : +d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getPropertyTypes(): Promise<Array<PropertyTypeViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("U2eWZwcW41MGJxZGVndzdjNnhmZXFhMT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : PropertyTypeViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getProperty(id: string): Promise<PropertyViewModel> {
		const $data = new FormData();
		$data.append("VjYnVwc3k5aToyb3FtcDN4c3pnM2RlMW", Service.stringify(id))

		return await fetch(Service.toURL("d1NTdqcWBiMWE5ZHg3ZndyM2UzNnMwNm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : PropertyViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async createProperty(shape: string): Promise<string> {
		const $data = new FormData();
		$data.append("B2aHdob3JiN2VpcXc2Y2NnbnhyMXI1b3", Service.stringify(shape))

		return await fetch(Service.toURL("tzNGZjM2B3Z3Z5dGp2bWRoY2VqcWF3YW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async createBorough(boroughViewModel: BoroughViewModel): Promise<void> {
		const $data = new FormData();
		$data.append("Mya2ltZGltbjcyeHdjdGcydGVpZDgyNT", Service.stringify(boroughViewModel))

		return await fetch(Service.toURL("J2c3hyNDQwNTdjeDs4c3htbWh2MWVnaG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async createStreet(streetViewModel: StreetViewModel): Promise<void> {
		const $data = new FormData();
		$data.append("YwNnJhZnZycjNzNGU3emQ0Y2RtNnhmZG", Service.stringify(streetViewModel))

		return await fetch(Service.toURL("VsbndnaTI4bTllbnh0endpaHdkM3w1MD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async createWaterBody(waterBodyViewModel: WaterBodyViewModel): Promise<void> {
		const $data = new FormData();
		$data.append("hnMjgxamVveGk2czR6YjQ2aHdxaGJsaG", Service.stringify(waterBodyViewModel))

		return await fetch(Service.toURL("A1bX53enB1cHV0cmQzNTYxdDgzaH10an"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async saveProperty(propertyViewModel: PropertyViewModel): Promise<void> {
		const $data = new FormData();
		$data.append("pvYjBwMX5xNGhpb2FwYWRpeWJ6OHFteT", Service.stringify(propertyViewModel))

		return await fetch(Service.toURL("F5djUwdW03bmAxcTlneDxoYXZiemU3Ym"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async archiveProperty(propertyViewModel: PropertyViewModel): Promise<void> {
		const $data = new FormData();
		$data.append("E0M2J3Ymt5cDY5ZWJnMHU1ZHo2YzUyc2", Service.stringify(propertyViewModel))

		return await fetch(Service.toURL("dta2hmZGV4dHdhZnJ4YzVnZWp2djV2Y2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}
}

export class BoroughService {
	async get(tag: string): Promise<BoroughViewModel> {
		const $data = new FormData();
		$data.append("M5endlbjBxeGJtZHIwdzBudX12c3lrdG", Service.stringify(tag))

		return await fetch(Service.toURL("ZsMjFkanx6MGp3OHl0Z2hmcGdnMXQ1cj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : BoroughViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async register(bounds: string, name: string, description: string, districtId: string): Promise<string> {
		const $data = new FormData();
		$data.append("lqaTR5bWd5aXl1bXlvbmN3ZjIxNGQwMn", Service.stringify(bounds))
		$data.append("BsZmUxZ3lvdmhpbGtleHgxN3FkMGFrcj", Service.stringify(name))
		$data.append("h2cTNqeWQ2NWY5ZHI5NWxsMzB6ZXR0em", Service.stringify(description))
		$data.append("0xOTYybDBpMDgzaHgxbWJ2ZjR6bzIyYW", Service.stringify(districtId))

		return await fetch(Service.toURL("pwcTdkZWRzZnswcWY4cjgzZGR4b2NpN2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async editBoundary(id: string, shape: string): Promise<void> {
		const $data = new FormData();
		$data.append("lndmJ6N3puaDlmYzAwd3lsa2dhY390Nz", Service.stringify(id))
		$data.append("JpMmdvMGdjNmk0Z3NzY2gxc380YTNrZT", Service.stringify(shape))

		return await fetch(Service.toURL("dubThrbnV2dGQ5dz03OXNvdzp0d2Jjb2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async list(): Promise<Array<BoroughSummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("J4amhucmNzdWdkM3gybmlvZjV4NnFodX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : BoroughSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async listDistricts(): Promise<Array<DistrictViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("hxczcwaDlrb2Jmc3k4MHRzOTc5cGY4dT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : DistrictViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async residentCount(id: string): Promise<number> {
		const $data = new FormData();
		$data.append("ppbnl3ZnRkZ2Y5ZzN6MzBveXQ0NnA2Yn", Service.stringify(id))

		return await fetch(Service.toURL("F0c3JlYTJ0bmlmOH9ndmc1bzdncWp3bz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : +d;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async officeCount(id: string): Promise<number> {
		const $data = new FormData();
		$data.append("ZwOGlmdXxqZGwwcGZnMmFwZGNjMGhscD", Service.stringify(id))

		return await fetch(Service.toURL("g2cTFyMzs4dGFlc28zNDFhcmEwM2RwNX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : +d;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async listOffices(id: string): Promise<Array<OfficeViewModel>> {
		const $data = new FormData();
		$data.append("E1b2ZvbWk2bWh3M3IwcX5lMnZ1cmh6ND", Service.stringify(id))

		return await fetch(Service.toURL("hrYXVjYmZtaWRxYXN4ajd3ajlhc2Z3cG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : OfficeViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async propertyCount(id: string): Promise<number> {
		const $data = new FormData();
		$data.append("hoY3FwZXBtcnJvcDRsNmdlY2c3N2x6ZD", Service.stringify(id))

		return await fetch(Service.toURL("ZhY2Jia2JwZnQweWl0cTNoN2hzajJscW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : +d;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async listProperties(id: string): Promise<Array<PropertySummaryModel>> {
		const $data = new FormData();
		$data.append("A3eHMyejg2ejQxZX1vM2Z3a2A0bGpjen", Service.stringify(id))

		return await fetch(Service.toURL("k4NmZqaWFqbTFxMjVmYXhjNGNrNW41cW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : PropertySummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class ChangeService {
	async getChanges(minX: number, minY: number, maxX: number, maxY: number): Promise<Array<ChangeFrameViewModel>> {
		const $data = new FormData();
		$data.append("JyMHZwbWcyNDBiZWE0anE3N21xeXRkNT", Service.stringify(minX))
		$data.append("ZpNXF0Zmh4Yn1sYz00bDhkdXRzZHY0ZW", Service.stringify(minY))
		$data.append("VydzRiNXZoNjdhb3luM3RjcmQwOXc5az", Service.stringify(maxX))
		$data.append("1lcWRjbGY3aXB6OXh6cGFlbmc2bzd6eT", Service.stringify(maxY))

		return await fetch(Service.toURL("Y5d2dmMjM4MHNyNng4bXJya3BjdTZjbm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ChangeFrameViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class CityService {
	async getCities(): Promise<Array<CityViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("JtamdiOHlyZH9lNmlhcz8zZXpiMmd3Ym"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CityViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class CompanyOfficeService {
	async find(tag: string): Promise<CompanyViewModel> {
		const $data = new FormData();
		$data.append("FodnMycHpnOHlsbmVqbzdwa2BsbHl3M3", Service.stringify(tag))

		return await fetch(Service.toURL("hpNW0waHBsMDdnNGdkZmVhMHhuaTJlb3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : CompanyViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getOffice(id: string): Promise<OfficeViewModel> {
		const $data = new FormData();
		$data.append("lpOWp4Z3Rzenc1YWdzejttZGZmcnI5Zz", Service.stringify(id))

		return await fetch(Service.toURL("Y4ZDhseWFuYXZib3g2cjgycjQ4aD91Nz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : OfficeViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getWorkOffer(id: string): Promise<WorkOfferViewModel> {
		const $data = new FormData();
		$data.append("M1dmQ1MWM4dDFqOTVjYTVzd2ZzcXhvbX", Service.stringify(id))

		return await fetch(Service.toURL("VyOGRxMXZndXV6Mj1vN2lqZ2U2dGllMz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : WorkOfferViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getCompanies(): Promise<Array<CompanySummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("Eydzl2b3hvZWY2OTNzb3g4bmYzMjNsZ3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CompanySummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async register(name: string, description: string, type: string, firstOfficeId: string, capacity: number): Promise<string> {
		const $data = new FormData();
		$data.append("RsdmF1OWVzeXo5MnllMmhmczlocDp1cX", Service.stringify(name))
		$data.append("JiZWBkZnAwZ2ljZHE0YmZmYnlpeW9xcT", Service.stringify(description))
		$data.append("RzdmQ4NT8xem1rbWJueXIxcWR0OX5yc2", Service.stringify(type))
		$data.append("s1bGF2azVqaWBwazhwZmI1Z2E2Z3Jjcz", Service.stringify(firstOfficeId))
		$data.append("oxa3VqZjprbmJtcmlrdjAzNTswYmhmdm", Service.stringify(capacity))

		return await fetch(Service.toURL("NnM21sNXg2b3dxeXtoN2l4bTNubGcxN2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async registerOffice(name: string, companyId: string, propertyId: string, capacity: number): Promise<string> {
		const $data = new FormData();
		$data.append("ZyNGVpZWlsNWB2eWBjb3VqNHt2aGl4dD", Service.stringify(name))
		$data.append("l3YzB6dWcycDFoeWFseWdha2RhMzptcT", Service.stringify(companyId))
		$data.append("dodHJhcWgxYzd4eDF4ejNva2d6Mzl3OX", Service.stringify(propertyId))
		$data.append("kxZTQ1eDJuMGM4NWh6ZH1vMzM3NjZpM2", Service.stringify(capacity))

		return await fetch(Service.toURL("tqa350NGZlOHptNTZna2lnc2FoazpxaW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async relocateOfficeToProperty(officeId: string, targetPropertyId: string): Promise<void> {
		const $data = new FormData();
		$data.append("NvYTR4OXlsb2Q3aW51aWoxZDg5ODd0cW", Service.stringify(officeId))
		$data.append("M3dGE0eWhrMDZrY2N3YWh1N3RlMG5oZD", Service.stringify(targetPropertyId))

		return await fetch(Service.toURL("Voa2ptcGc1dmRxeDVhYTE5MGJ0ND9kaH"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}
}

export class EpochService {
	async timeline(): Promise<Array<EpochTimelineModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("ZocWgzc2BueXhqbGVtZTYyc2E3b3Zwem"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : EpochTimelineModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getEpochs(): Promise<Array<EpochViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("NtYmVpcjM3eWZ4OWczaHVsMWVpbmN0cW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : EpochViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class GameService {
	async getPlayers(): Promise<Array<PlayerViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("pkYWNsZmA2MWVzdXhmYXF0ODVscjV0ZW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : PlayerViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getOnlinePlayers(): Promise<Array<PlayerViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("FxanB4eTFwbHRmYTFxaGw4dWA5Z2wzYj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : PlayerViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getPlayerPositions(): Promise<Array<PlayerPositionViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("FiZTdmNWFqODRkbWJsenU3bGVmejQ5cj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : PlayerPositionViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class HistoricListingService {
	async getGrades(): Promise<Array<HistoricListingGradeViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("pzazpkdHZiZTFlcHVqYTZhZ2puM2kyZ2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : HistoricListingGradeViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getModifiers(): Promise<Array<HistoricListingModifierViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("h5dHl6dTNxOHtnbGZ6YWNsYzdlYWBxNX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : HistoricListingModifierViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async addListing(propertyViewModel: PropertyViewModel, grade: HistoricListingGradeViewModel): Promise<void> {
		const $data = new FormData();
		$data.append("QzZTg0Y3Jza2VxY3E5azlvdzVoaDkyMj", Service.stringify(propertyViewModel))
		$data.append("Y5aHJ4b2UwZ2pkZ3R1N285MDkxZnV2c3", Service.stringify(grade))

		return await fetch(Service.toURL("YzcjNuOWlqM3VzYWJpdT5lN39xYmZzNz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async addModifier(propertyId: string, modifierId: string): Promise<PropertyHistoricListingModifierViewModel> {
		const $data = new FormData();
		$data.append("FyMXVia29sNjN3ZG1naT1teHZzdWN0ej", Service.stringify(propertyId))
		$data.append("M2MTNoNWFqbWAybGxrb3M0Z2U0azF4cG", Service.stringify(modifierId))

		return await fetch(Service.toURL("hmc3RueXJneWJ1MnB1Zzd3cmx5aWZsc2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : PropertyHistoricListingModifierViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async removeModifier(linkId: string): Promise<void> {
		const $data = new FormData();
		$data.append("kzaWBqZmJtMjV6bTRjaDNoMWQ2Z2dxZn", Service.stringify(linkId))

		return await fetch(Service.toURL("IwaWRoOGpwcTdjb3NxeWpxaWtwZTY3M3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}
}

export class ImpressionService {
	async list(): Promise<Array<ImpressionViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("FpMHF2ZmRrN215Y2xuMmU0cmgza2hscT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ImpressionViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class ItemContextService {
	async getContext(id: string): Promise<ItemContextViewModel> {
		const $data = new FormData();
		$data.append("hzeXR4aGQzc3JlcW82OWVnZWZodWE5N2", Service.stringify(id))

		return await fetch(Service.toURL("oxeGFxaTJud290OTFmYnZpZ3lqajIwa3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : ItemContextViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async annotateContext(id: string): Promise<string> {
		const $data = new FormData();
		$data.append("tsYXRpeGVsYXhzcnJnd3BrenExc3g0Mz", Service.stringify(id))

		return await fetch(Service.toURL("E1cWFsczY0Mzp3MHNnMHloaDdwb29vd3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getFragments(id: string): Promise<Array<ItemContextFragmentViewModel>> {
		const $data = new FormData();
		$data.append("QwcWFycm5ibnZuaTE2c3FncDR2MTFsOH", Service.stringify(id))

		return await fetch(Service.toURL("ZzNWdiZHV2aWg0ZzY3aDVkaXI3ZWg5MT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ItemContextFragmentViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getBacklinks(id: string): Promise<Array<ItemContextBacklinkViewModel>> {
		const $data = new FormData();
		$data.append("ZxbWl0bnh5ZGE3NjFzbGk1ZzpzN3ExeG", Service.stringify(id))

		return await fetch(Service.toURL("FqNDJjNzZ5NmJlb2Y0cTEzZTAwcDNrbT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ItemContextBacklinkViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class LawHouseService {
	async getSessions(): Promise<Array<LawHouseSessionSummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("FhNmk4YT9mdGlwem83b2U2MW04NWdudW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : LawHouseSessionSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getSession(id: string): Promise<LawHouseSessionViewModel> {
		const $data = new FormData();
		$data.append("BoeXUxZGZka3ZvMGI1ZX1yZThzdmZ0NX", Service.stringify(id))

		return await fetch(Service.toURL("FjemcwbHIxaTVub2c1aDozOTNmeDduYz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : LawHouseSessionViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class LegalEntityService {
	async find(search: string): Promise<Array<LegalEntityViewModel>> {
		const $data = new FormData();
		$data.append("JocWczYmk0MHJtYWNvcHN1ZjJ0bGZoeT", Service.stringify(search))

		return await fetch(Service.toURL("NjbGJtbzE1cmRqdmdmaTR4cnhlZXN1Mz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : LegalEntityViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async findById(id: string): Promise<LegalEntityViewModel> {
		const $data = new FormData();
		$data.append("Z2enBhaH54eDQ5NHxrZGM2ZWpkMWozcD", Service.stringify(id))

		return await fetch(Service.toURL("Q3dTc1ODxpNGRreWlxemV2Mj5qcHZ4Mm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : LegalEntityViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async listFeatured(): Promise<Array<LegalEntityViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("lvYjBpYWJzd2Joajozd3VkazdhZjBobz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : LegalEntityViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class LifeService {
	async ticker(): Promise<Array<ResidentTickerModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("htaGJyZ2pqM3hzM2NxMzl4aDJ3c2Nsbz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ResidentTickerModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getResident(tag: string): Promise<ResidentViewModel> {
		const $data = new FormData();
		$data.append("g5bmNiODV3dmF5N2JmY3JjY2dvZ3ZveD", Service.stringify(tag))

		return await fetch(Service.toURL("B6eWMwaDNkZ3NvOWNjdnRmdHx6anJrOD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : ResidentViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getEventHistory(id: string): Promise<Array<ResidentEventViewModel>> {
		const $data = new FormData();
		$data.append("5pOHt2NGU2ZzJxenFrcDQwZHlsOWQ2bG", Service.stringify(id))

		return await fetch(Service.toURL("FyYXcxZ2hocDg2dmUxeX1vN25jZGU1YT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ResidentEventViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getRelations(id: string): Promise<Array<ResidentRelationViewModel>> {
		const $data = new FormData();
		$data.append("IxaD93ajg4aWx5eWBwc3ZkOHVlejU2Zm", Service.stringify(id))

		return await fetch(Service.toURL("huZ2F0ODhpb2VuajhyZ31oMmFrY2Y0b3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ResidentRelationViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getAssessmentMatches(id: string): Promise<Array<ResidentAssessmentMatchViewModel>> {
		const $data = new FormData();
		$data.append("8yZTo2eTl5eTJsajl2bnNvYWRrbDRkbD", Service.stringify(id))

		return await fetch(Service.toURL("FydmgzM3owMHdueDVvZWc1NzI5a25vaH"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ResidentAssessmentMatchViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getAssessmentParameterMetrics(): Promise<Array<ResidentAssessmentParameterDistributionViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("o4YXdsYXdtZTcxeDptc2toMWhicXF2bX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ResidentAssessmentParameterDistributionViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async listResidents(page: number): Promise<Array<ResidentSummaryModel>> {
		const $data = new FormData();
		$data.append("J1aTRnbHQ4YmMxdWQwZzUycDlheHMydX", Service.stringify(page))

		return await fetch(Service.toURL("huMGxqZmMyZD16eHtmaXIxOTo0aTVqeT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ResidentSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async search(query: string): Promise<Array<ResidentViewModel>> {
		const $data = new FormData();
		$data.append("c2cWYybjR0ZjdramJraXF2d2N0MnZmNX", Service.stringify(query))

		return await fetch(Service.toURL("c3bHdmNmN1bGNyd28yMXF1b2M1YmdyNX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ResidentViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async listGivenNameFrequencies(): Promise<Array<NameFrequencyViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("kwd2V1ZzBubGRrbndoc2B5djU4OGNtbj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : NameFrequencyViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async listFamilyNameFrequencies(): Promise<Array<NameFrequencyViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("N4YmRoODs3MWk5dmI1NWpiNTc1Z2I4MD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : NameFrequencyViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class MarketService {
	async getCurrentCycle(): Promise<MarketCycleSummaryModel> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("lwaTVkMG9wN2d1ZnRveGo5Ymc4MX95cG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : MarketCycleSummaryModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getCycle(id: string): Promise<MarketCycleViewModel> {
		const $data = new FormData();
		$data.append("YzZjBybWRsaGJldTRwcGgwZXY3cGhyMX", Service.stringify(id))

		return await fetch(Service.toURL("o1cDEyZGlvYjlud2FydXx2Z2gydnxiMG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : MarketCycleViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getCycleNeighbors(time: Date): Promise<Array<MarketCycleSummaryModel>> {
		const $data = new FormData();
		$data.append("VscWIzOXBoaXN0MDN4ejF0NmBybThsYW", Service.stringify(time))

		return await fetch(Service.toURL("NncDV5anJndTRjbnF1MmBja3I0cWV6Mj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : MarketCycleSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getCommodities(): Promise<Array<CommoditySummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("lvNX91azNidWk1ZX91cW5tdmdmbjkyaG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CommoditySummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getSymbolTicker(): Promise<Array<CommoditySymbolTickerViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("Q5Y2Y2Y2h3ZGA0YXF0bGR3dXtvZmR4c2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CommoditySymbolTickerViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getSheet(): Promise<Array<CommoditySheetViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("FuODs3dnp2cXUzOHtxeXN1MXNxdG8wbm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CommoditySheetViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getRatings(): Promise<Array<CommodityRatingViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("J5dG5oY2MzZGVtYnZmaHlobT9hbTlkej"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CommodityRatingViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getRating(id: string): Promise<CommodityRatingViewModel> {
		const $data = new FormData();
		$data.append("Q0MWBybjh3ZWlzeWFxcms2cDdkcWR3Zn", Service.stringify(id))

		return await fetch(Service.toURL("djbXpua2pjMjZweGdnbHt5NjJjamNsMX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : CommodityRatingViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getCommodity(tag: string): Promise<CommodityViewModel> {
		const $data = new FormData();
		$data.append("NrZzYyMjUyM3JrZGpkc2NtdDF6anllZH", Service.stringify(tag))

		return await fetch(Service.toURL("gzZWZkbmlnMHdrYnc3OD92MGQ5N2lwNn"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : CommodityViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getCommodityRatings(id: string): Promise<Array<CommodityRatingChartModel>> {
		const $data = new FormData();
		$data.append("N4a2c2cHZ2eWN4NjF0dXNsaWgwYXVvY2", Service.stringify(id))

		return await fetch(Service.toURL("JrNH5qa2B5M3FnbnI0Zzs3MWIwNDR5Zm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : CommodityRatingChartModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getStock(entityId: string): Promise<Array<StockViewModel>> {
		const $data = new FormData();
		$data.append("pidzE4ZDFqd2AyaTBtMmNucGhnaTp0ND", Service.stringify(entityId))

		return await fetch(Service.toURL("RhYXtoejV3ZWVhbzwzaTdoczl6b3Mxaj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : StockViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getBids(entityId: string): Promise<Array<TraderBidViewModel>> {
		const $data = new FormData();
		$data.append("Nyd2Q1azNqaX4yZGF4dzlwcXNneHA3bH", Service.stringify(entityId))

		return await fetch(Service.toURL("9hMTg1M2d5dDg1NnJ3ZDZ5NjM0dGJhej"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : TraderBidViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getAsks(entityId: string): Promise<Array<TraderAskViewModel>> {
		const $data = new FormData();
		$data.append("VrMmRpNjtmNT1ra3Jwd3Fxb2Q2cmVseW", Service.stringify(entityId))

		return await fetch(Service.toURL("o4M2BmZmdqaWhrbGZqcjl2M3A1cG5ydW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : TraderAskViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getOpenSeedStock(entityId: string): Promise<Array<StockSeedViewModel>> {
		const $data = new FormData();
		$data.append("N1cTNoYzd4c2V4MzRqNHNueXRmcXFucG", Service.stringify(entityId))

		return await fetch(Service.toURL("RjcTU4Nnt1d3Z0Y3k5OTM3MnZ0Y2FlbW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : StockSeedViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class MetricService {
	async list(): Promise<Array<MetricViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("JobTc2MmQwODI1YWFhbndodHVlZ2VtMX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : MetricViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async listBoroughMetrics(): Promise<Array<MetricListValueViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("cyMDZnM2cyZnV3ZHdmY29pMzhraGQyMm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : MetricListValueViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async plot(id: string, start: Date): Promise<Array<MetricValueViewModel>> {
		const $data = new FormData();
		$data.append("NvNjYzd3V0MDV4ZWlxaHQ5YndjZHl2cG", Service.stringify(id))
		$data.append("ZoNHI0aD8zbTl2bmAyY3c2ZTU5aWBibj", Service.stringify(start))

		return await fetch(Service.toURL("V4d2kxM3N6aHtqNHc3YTkydGlmaGBtaj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : MetricValueViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class MiliatryService {
	async getUnit(id: string): Promise<MilitaryUnitViewModel> {
		const $data = new FormData();
		$data.append("52MjhhM2pvZ21vMm9rcnViYWA3NmA1Mm", Service.stringify(id))

		return await fetch(Service.toURL("IxbGhidGxjcnZ5djQzZzRsZ3M4dDNybD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : MilitaryUnitViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getUnits(): Promise<Array<MilitaryUnitSummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("5reGQ1NH1qMWlxNzcyZDF0MHh1ZHs0Y2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : MilitaryUnitSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async assignFacility(propertyId: string): Promise<MilitaryFacilityViewModel> {
		const $data = new FormData();
		$data.append("Vwdm5kZjRpMTdsdWNpYWZ3MmJxNmB4c2", Service.stringify(propertyId))

		return await fetch(Service.toURL("B6dXczd3FkMj12YT53NmVsMXYzYWE2Z2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : MilitaryFacilityViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async updateFacility(facilityId: string, name: string, unitId: string): Promise<void> {
		const $data = new FormData();
		$data.append("RnaGZ6Znd1YXE0ZHhrdjdzNWhzcGhlZm", Service.stringify(facilityId))
		$data.append("czNzlzaTZraXJ0dDZ1NWQ2cDlkbHUxan", Service.stringify(name))
		$data.append("w4eWx3bWI1aGE3bWgzMXljMH94czRzMj", Service.stringify(unitId))

		return await fetch(Service.toURL("Rkb2JpMWJ2NG94cWliMnl1aXk2ZXM1Nz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async closeFacility(facilityId: string): Promise<void> {
		const $data = new FormData();
		$data.append("ZvN29ybmdhZTRtMGFrbXJkZW9oeXV6Z3", Service.stringify(facilityId))

		return await fetch(Service.toURL("NmNzhpNjA0NWkxemZ6bWp2ZHowanBzYT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}
}

export class OracleService {
	async nextProposal(): Promise<OracleProposalViewModel> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("JseDtianR6Z3dkZ2RpNnFrcWdjeTFieX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : OracleProposalViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async review(id: string, realistic: boolean): Promise<void> {
		const $data = new FormData();
		$data.append("JiMXRuNDI4MzI2ZGFpdXN1amZ5eDBwYW", Service.stringify(id))
		$data.append("Zqb3A0bWU0c3c4d3didTY1ZW45dmd6aW", Service.stringify(realistic))

		return await fetch(Service.toURL("c1M3BrenZva2ZjaXBjcGZrYj5uMTZ2bm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async discardArticle(id: string): Promise<void> {
		const $data = new FormData();
		$data.append("kzOWdxdWF6ZWRjZmB1cWQ1NTg2ank0Yn", Service.stringify(id))

		return await fetch(Service.toURL("F6bzczaH5iZGNqNWtsNDltaGtla245NG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async about(id: string): Promise<string> {
		const $data = new FormData();
		$data.append("N4NzU2OXtwMjhmOWZ6cHgwaXdpbjU1NT", Service.stringify(id))

		return await fetch(Service.toURL("M4N2ZjaWNsdWByOHxidTdpOTlib3loOG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class PlanService {
	async list(): Promise<Array<PlanViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("Q3bXdrZmpqaThtZ2ZvcGkxZ21qN3p1a2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : PlanViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getPlan(tag: string): Promise<PlanViewModel> {
		const $data = new FormData();
		$data.append("w5c2gweHR6cWM4NDZ4c3gwNGN1amVpcD", Service.stringify(tag))

		return await fetch(Service.toURL("I3dGZwNmE3NHV5MXg4ZGZmd2dvbmxncj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : PlanViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async create(name: string, description: string, authorId: string): Promise<string> {
		const $data = new FormData();
		$data.append("NpND85dGFtY3F1NnMxaH5kbHB0N3ZuM2", Service.stringify(name))
		$data.append("dpcTIwdnk3a2Fid3kweHU3dWVjMmR2bH", Service.stringify(description))
		$data.append("dyOTJoeXM4andscmhzMnNoYXN2dmE5Nz", Service.stringify(authorId))

		return await fetch(Service.toURL("d4MmlrOHM3c3QwMHR0N3dnZHI5em01aG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async save(id: string, name: string, description: string): Promise<void> {
		const $data = new FormData();
		$data.append("42bzJud35ycmFoNTNnZH8yYnNkMHV1dD", Service.stringify(id))
		$data.append("F6aWA4OGI1bDlldng0MXZwdD03a3NucG", Service.stringify(name))
		$data.append("RlYXFxMjkwOWBqczdqbjk3cngzcThsdD", Service.stringify(description))

		return await fetch(Service.toURL("Jrajx1bjg5ejQ4dWR2bGlucmAwNXYxc2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async setAuthor(id: string, authorId: string): Promise<void> {
		const $data = new FormData();
		$data.append("9qN2BnenYzcGFlbmI0eHZscndlZ3pjdX", Service.stringify(id))
		$data.append("hhNjQ2ZWZ5ejZ0cHljd2NydnR2bmdhNG", Service.stringify(authorId))

		return await fetch(Service.toURL("Bqb2dpaHVvNDZvNzpvOHUxOTFib25xZ2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async addShape(tag: string, path: string): Promise<void> {
		const $data = new FormData();
		$data.append("Z6aGZxMXJxMXxqZmRzM2AzOWZxbjZ6dG", Service.stringify(tag))
		$data.append("h1NHhleTFvOWNsYzN2OX5keHFlcjUzY3", Service.stringify(path))

		return await fetch(Service.toURL("w5YWlzbGg1cmp1cXd0MGwzaHV0OTF3N3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async saveShape(id: string, label: string, stroke: string, fill: string, close: boolean): Promise<void> {
		const $data = new FormData();
		$data.append("FpOXI1dXxrYWhjc3J0cX03MThpbX9kb2", Service.stringify(id))
		$data.append("1scTgxdTZhZTo3MWkyYWFqZT5meDtodW", Service.stringify(label))
		$data.append("Jsd2RrcHJxZTQwOWhrZGN1bmNubTQ5c3", Service.stringify(stroke))
		$data.append("lqdWh1YnRkbTt5NzVwMWlvcHFvNGJyY2", Service.stringify(fill))
		$data.append("FmNDJxa3N0M2JxYWloenlpbmdmZ2k3OD", Service.stringify(close))

		return await fetch(Service.toURL("Jka3kxbW53NG1uej13OW9iZ3hrM35hNG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async archiveShape(id: string): Promise<void> {
		const $data = new FormData();
		$data.append("x2bzozdmBnaTZ5ND8wcn1vbnVidn9ob3", Service.stringify(id))

		return await fetch(Service.toURL("J0YWB2bWxvYWM0dmNrb2lzd3l5eHc0OX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async unarchiveShape(id: string): Promise<void> {
		const $data = new FormData();
		$data.append("hrcXEydXZ4dzs4ZjkxMDZiZDlwYnRjZn", Service.stringify(id))

		return await fetch(Service.toURL("p0NzVieGxuN28zOGFkentucjs1Z3g1en"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}
}

export class PropertyService {
	async reviewNext(): Promise<PropertyViewModel> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("B6a35iOTdxZHd0cDkxcHN4ajI5b2QzNH"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : PropertyViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async createDwellings(propertyId: string, count: number): Promise<Array<PropertyDwellingViewModel>> {
		const $data = new FormData();
		$data.append("9ndGVpMzF2eXQ3OWNlOGtpeHRiMml1N3", Service.stringify(propertyId))
		$data.append("l5Z3JiZ2J2MTN2dDdxMnEzZ2F5c3BjZm", Service.stringify(count))

		return await fetch(Service.toURL("55OHRoMmdoY2Q3c2Rzb3JvZGF3NWRkMG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : PropertyDwellingViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async createBuilding(propertyId: string, boundary: string): Promise<BuildingSummaryModel> {
		const $data = new FormData();
		$data.append("YyZXJidGMzOGBieWEwMTJweDVnaGc1bD", Service.stringify(propertyId))
		$data.append("NxNDIwaWU4aXRya3V0aXJxdXVkbGkzNW", Service.stringify(boundary))

		return await fetch(Service.toURL("Y2YWVmY2lsZDZ5amIxMGRubHl5bT5rcD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : BuildingSummaryModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async findTouchingBoroughs(propertyId: string): Promise<Array<BoroughSummaryModel>> {
		const $data = new FormData();
		$data.append("x4Zml2emh6bmZ4dzVyMD85a3VybDNhZT", Service.stringify(propertyId))

		return await fetch(Service.toURL("I1Y2VpcmdnOGUwcWFuOTc2bWQ1NHhud3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : BoroughSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async assignSoleOwner(propertyId: string, entityId: string): Promise<PropertyOwnerViewModel> {
		const $data = new FormData();
		$data.append("xxNnpkOXJiZ2dkNjJjdGBpdzgxcDtrY2", Service.stringify(propertyId))
		$data.append("ZybDVoNDkydzlyY3p6b2Vydn91MWVpY3", Service.stringify(entityId))

		return await fetch(Service.toURL("hzbzE0dDd1MmRhZnw1Z3c0dWFwa2Yzcj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : PropertyOwnerViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async assignValuation(propertyId: string, plotAreaPrice: number, buildingAreaPrice: number): Promise<void> {
		const $data = new FormData();
		$data.append("EwMmpvdnhlZ35xd3BpczhydWFsc2JzeD", Service.stringify(propertyId))
		$data.append("QycjQ2N3M1MX54bW1iYmFoaG53aTQ5bn", Service.stringify(plotAreaPrice))
		$data.append("p5NWZtNHJqMTd2OGIybWllZX9xeD8wem", Service.stringify(buildingAreaPrice))

		return await fetch(Service.toURL("k5NWY1dmQ4cGVvb2UyOWRrOGpvNDFvdj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async saveBuilding(viewModel: BuildingSummaryModel): Promise<void> {
		const $data = new FormData();
		$data.append("Q0amZyeDdwbzlqZ3I5ZmtmbnVxZGM1dG", Service.stringify(viewModel))

		return await fetch(Service.toURL("JzbzZkYm5pcmNheXl3aTJrYXR1ZnMwbn"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async archiveBuilding(id: string): Promise<void> {
		const $data = new FormData();
		$data.append("9zNmQxaHQ3M3F0MTAwamRvcnlzZjduZW", Service.stringify(id))

		return await fetch(Service.toURL("N0c3d6cDB3eGN3aXQ0bHlybntjMH9za2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async editPlotBoundary(propertyId: string, boundary: string): Promise<PlotBoundarySummaryModel> {
		const $data = new FormData();
		$data.append("dwbmRjbWR1bGE2NjFndzJ1enw0b2VyMX", Service.stringify(propertyId))
		$data.append("I4NmJpenJib2hzcWhoOXgxMX53bHlvdD", Service.stringify(boundary))

		return await fetch(Service.toURL("BtamlqZDJobHc3OXluMmd0bWZ2Y3FhYm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : PlotBoundarySummaryModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getDwelling(dwellingId: string): Promise<PropertyDwellingViewModel> {
		const $data = new FormData();
		$data.append("ZrbnJjemY1Z2B5cmNiNWQ0YT1pZDJten", Service.stringify(dwellingId))

		return await fetch(Service.toURL("VrbWI2azp6ZTJlOWMxZGcwd3NleWE0cW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : PropertyDwellingViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async relocateTenancyToProperty(dwellingId: string, targetPropertyId: string): Promise<void> {
		const $data = new FormData();
		$data.append("NycXF2aTJvZHdrZzZsM3llb2p3aXlzZG", Service.stringify(dwellingId))
		$data.append("VrM2ZvMmJ5YmR5ZWZ1aHNrbDJ0Yno5ND", Service.stringify(targetPropertyId))

		return await fetch(Service.toURL("5kdXd2aXMwejlxOTB4NGVwYXJrcnE5OW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async relocateAllTenancies(propertyId: string): Promise<void> {
		const $data = new FormData();
		$data.append("cyemljNGM2MGRhNGRyeHB3Z2JqaHl6dD", Service.stringify(propertyId))

		return await fetch(Service.toURL("o5YmBrbGJrbmJja2xxZWFtcm82ZGNmZT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}
}

export class PublicationService {
	async getPublication(tag: string): Promise<PublicationViewModel> {
		const $data = new FormData();
		$data.append("Y0amFoNTk2dWxiZHB2NWV6azF6NTZ6NX", Service.stringify(tag))

		return await fetch(Service.toURL("h6NmRpZnF3eHBhemx2am50a3Ftd2ZrZH"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : PublicationViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async listPublications(): Promise<Array<PublicationSummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("hmYjhhbnQwaTx0Mm1hZXRleD5hYmR3M3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : PublicationSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getArticle(id: string): Promise<ArticleViewModel> {
		const $data = new FormData();
		$data.append("JhZ3kwamJnYWVyYWB6ZWYxbGRoZXB1a3", Service.stringify(id))

		return await fetch(Service.toURL("drMjJ0Nm40YWV2b3F6dzt4ZXdremBvMm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : ArticleViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getArticleContent(id: string): Promise<string> {
		const $data = new FormData();
		$data.append("IxdjlzOHlheGNtZmN1cGE0ZnV2YTZsM2", Service.stringify(id))

		return await fetch(Service.toURL("N5ZjNjamYyZTBodXNqbmlpemR1dTcwbj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getNewsticker(): Promise<Array<ArticleNewstickerModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("FsZGx5dTMzY20wcTh3ajh5YmRueHJ6NH"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ArticleNewstickerModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async listNewestArticles(page: number, publication: string): Promise<Array<ArticlePreviewModel>> {
		const $data = new FormData();
		$data.append("dzdXMydWI2ZmE4a3Vya2Q4NTpjeWc1bz", Service.stringify(page))
		$data.append("FzenJlNHNwNmh4c2ZhaHtmejswaDVqaj", Service.stringify(publication))

		return await fetch(Service.toURL("NoMX80NmgxNTFyZTB4dzB3eDBzZHFtd3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ArticlePreviewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async createArticle(publicationId: string): Promise<string> {
		const $data = new FormData();
		$data.append("BsdT10cmlhMDtwangxNHF2cTZ0aTMyd2", Service.stringify(publicationId))

		return await fetch(Service.toURL("9naWs5bzEzaWUxNmR2MTU1cj1vbWljaD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async saveArticle(id: string, title: string, body: string): Promise<void> {
		const $data = new FormData();
		$data.append("YycTYxbmI3Yn55dzdid39lYTAyY3d2am", Service.stringify(id))
		$data.append("doMHx0emR6cHR4aDw0eXl6NWthaHp4aG", Service.stringify(title))
		$data.append("FpbWFvNmZlMj5mNHdhbGE3dm12MWdzNn", Service.stringify(body))

		return await fetch(Service.toURL("JraWlqZDJhbmd1YnU5d3wzMHVuYj9ydX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async uploadImage(id: string, data: Blob): Promise<ArticleImageViewModel> {
		const $data = new FormData();
		$data.append("t4eGZoNHJuZzV0NXV0b2FuN3U3Ymk2NG", Service.stringify(id))
		$data.append("FnNWR0eXFuYTQ4OWl4N3NsdjoyYzdkMn", data)

		return await fetch(Service.toURL("cxa2RvMHp1aGg3ZDJiaGp1YmZqZjY1eH"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : ArticleImageViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async captionImage(id: string, caption: string): Promise<void> {
		const $data = new FormData();
		$data.append("RrOHZhY2x5OGczenZic3hrcG93dGNiMz", Service.stringify(id))
		$data.append("NhMW1ibDQ1M21iZ3Z3c3t3OWdsb2xvaW", Service.stringify(caption))

		return await fetch(Service.toURL("R6Mng4aGRzc3kxNGVyMmQxcGRtMGc3bm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async removeImage(id: string): Promise<void> {
		const $data = new FormData();
		$data.append("duZnhpOWVwandzY3pxaXVxem9nc2VwcT", Service.stringify(id))

		return await fetch(Service.toURL("p0MHJzNGV4bTh3MG1nMWJ6bD00bHBmY2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async publish(id: string): Promise<void> {
		const $data = new FormData();
		$data.append("loc2IzMGQxdzliYzhrZ3NwYjlrNHp4Ym", Service.stringify(id))

		return await fetch(Service.toURL("V6M2k2b2I2cD1maWM0NHV0eD45eDBxbm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async createDraft(publicationId: string): Promise<string> {
		const $data = new FormData();
		$data.append("NkbT5zcT5raT11MzlhMmF1NmQyZ2hpNz", Service.stringify(publicationId))

		return await fetch(Service.toURL("k2MzFqN3xtcW1tODV5YzB1bDRiYjVwcG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async saveDraft(id: string, draft: string): Promise<void> {
		const $data = new FormData();
		$data.append("A2ZnZmcDFuZmZodHRzNDhqZzI3bzVpNj", Service.stringify(id))
		$data.append("E3MWczcmRxNGR0Zzp1amliMTRieTlhNm", Service.stringify(draft))

		return await fetch(Service.toURL("xwdHdjbjQ5b3I1bGpoOWMxMnhqazZtcG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async interpretDraft(id: string): Promise<void> {
		const $data = new FormData();
		$data.append("1zZDR5eWljM29mN2ZvcmwwaWNuNmt5Y2", Service.stringify(id))

		return await fetch(Service.toURL("lvemgyNDIwaGQ4eWgwMGNqN2ZrcmJ6dX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async getDraftReview(id: string): Promise<DraftReviewViewModel> {
		const $data = new FormData();
		$data.append("dxNjV3Yzd4NmFjYntpYml6OWNqeHV5cG", Service.stringify(id))

		return await fetch(Service.toURL("Z4d3R5b2k1czppMWllZjN6ZzZ1bmluNj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : DraftReviewViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async selectAnswer(questionId: string, answerId: string): Promise<void> {
		const $data = new FormData();
		$data.append("VtZm1remV0NG5kNGl1Y3B2c3U0dDl2dD", Service.stringify(questionId))
		$data.append("MwbXQzcj1pMH82ajhjN3NrazBhZGZvdm", Service.stringify(answerId))

		return await fetch(Service.toURL("dpcnNvNGN6MW42cWlnODNoNmU3eXpiam"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async editAnswer(answerId: string, content: string): Promise<void> {
		const $data = new FormData();
		$data.append("g4cXFsajR1cnZ0NDljdWcybXQxYzcwbH", Service.stringify(answerId))
		$data.append("90MHxkZzFnNzRieHpqNzkxMWQ2bW44dD", Service.stringify(content))

		return await fetch(Service.toURL("Zra2cxbDNuZGJicmpyYWljeWxhMzAwdj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async hasPendingDrafts(): Promise<boolean> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("5icGBiNmNiNW9pZXJubWQyZHFoOGMyaT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return !!d;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async listPendingDrafts(): Promise<Array<DraftSummaryModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("F2cX52Y2U0cG52djRmanFxMWNjODFlan"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : DraftSummaryModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class ChatService {
	async start(tag: string): Promise<string> {
		const $data = new FormData();
		$data.append("g1aGFnaGE4aGhta2RicnJxdzdqOT1sN2", Service.stringify(tag))

		return await fetch(Service.toURL("k4NXU5azV0bnB6NDVyeGl4ZWUybXM3MH"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async read(chatTag: string): Promise<Array<ChatInteractionViewModel>> {
		const $data = new FormData();
		$data.append("Rkd3VxNGFuaWMyN3RvdzJjaGlrZWRjbG", Service.stringify(chatTag))

		return await fetch(Service.toURL("g4c2I5ZjkxcWE1bGE2cjB5aWYyM2oyaG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ChatInteractionViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async send(chatTag: string, message: string): Promise<Array<ChatInteractionViewModel>> {
		const $data = new FormData();
		$data.append("prbXM3dnU2aTAyNDYxdWs5aWdtbnRsZn", Service.stringify(chatTag))
		$data.append("J2ZXFweXFuNGd1cmQ1enFsaG14NTA5c3", Service.stringify(message))

		return await fetch(Service.toURL("F5ZTIxMn00a2h0MWhuZXVlZGBvMWhieX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : ChatInteractionViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class SchedulerService {
	async getQueue(): Promise<Array<QueuedTaskViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("lrZHJ0cXU2M3Z3dXdtMDxxZTQ4MzlocW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : QueuedTaskViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class SquareService {
	async getSquare(tag: string): Promise<SquareViewModel> {
		const $data = new FormData();
		$data.append("10N2Q0ZDh2YjhnZHRlZmE4am1wZn50Zm", Service.stringify(tag))

		return await fetch(Service.toURL("c3cH9kanZiMXczc2NwazA3dXF5bmZveW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : SquareViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getFillHistory(id: string): Promise<SquareFillHistoryModel> {
		const $data = new FormData();
		$data.append("B3amZvdDExdmZzc2FxOGYzb2NmdWQzcH", Service.stringify(id))

		return await fetch(Service.toURL("RhNz82MWYwY2VtYmU0NXFrcXlqMHtsMm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : SquareFillHistoryModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async createSquare(shape: string, name: string): Promise<string> {
		const $data = new FormData();
		$data.append("YyemZ0b2AycTlraDFkbzRzbzU3d3VyZD", Service.stringify(shape))
		$data.append("NqeTlhYXhod2NoaWdzZmFzcXg5YzpveW", Service.stringify(name))

		return await fetch(Service.toURL("g0eWd3YTJtMDFnam1lank0NWZ2YXU1MG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async rename(id: string, name: string): Promise<void> {
		const $data = new FormData();
		$data.append("lkd3R6cHBkOTJhd2o0M2NwbzhiOWVyMW", Service.stringify(id))
		$data.append("cxeXVvYnI0bXY4dDJlMjtsMn52bzlhZT", Service.stringify(name))

		return await fetch(Service.toURL("lxYjU5N2hlMXRwMmZhYntiNT5scXkzdG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async editBoundary(id: string, shape: string): Promise<void> {
		const $data = new FormData();
		$data.append("kzbTBkM2psZGliaTBwNDpwZnw1NXFiZX", Service.stringify(id))
		$data.append("F4bmRsbzhpNWYzcGF4YmhzdnRvYnNqNG", Service.stringify(shape))

		return await fetch(Service.toURL("Rqbnp3NnlpejF0aWdpZGJtcjNrbDM5NT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async archive(id: string): Promise<void> {
		const $data = new FormData();
		$data.append("RuMGl3MTE2OWRtN2MzZnM5MnQzMHQxMH", Service.stringify(id))

		return await fetch(Service.toURL("Rjc2h0Nm9mOWhiank1czE2cm1jeDljZG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}
}

export class StreetService {
	async getStreet(id: string): Promise<StreetViewModel> {
		const $data = new FormData();
		$data.append("dkY3R1cnN0eDFybWVyaWg3cXxnMWJscG", Service.stringify(id))

		return await fetch(Service.toURL("Z0Zzg2ZmYzaHl1YWVuOHdlczRtMj9rdm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : StreetViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getFillHistory(id: string): Promise<StreetFillHistoryModel> {
		const $data = new FormData();
		$data.append("s5NHVwN3I0ZHNzZ2U3ZWM3Z3w5b3M5b2", Service.stringify(id))

		return await fetch(Service.toURL("N4Y3owY2N1eDd5eDpveDMyMXB2NmY2ZW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : StreetFillHistoryModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getPeerPlots(id: string): Promise<Array<PlotBoundaryShapeModel>> {
		const $data = new FormData();
		$data.append("Ztejp0b2lkNGRxM21rczN3d2YwbTF1NW", Service.stringify(id))

		return await fetch(Service.toURL("JzamMxc2JrZjlvMjttaWF1aXVybXRiZD"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : PlotBoundaryShapeModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async createStreet(path: string): Promise<string> {
		const $data = new FormData();
		$data.append("Ribj40ZmZsMm1xdm10ZTdtMXR3MzZlb2", Service.stringify(path))

		return await fetch(Service.toURL("RqZ3hwc3I2a3Bhem9qZ35wYzdrcmdyYX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async rename(id: string, name: string): Promise<void> {
		const $data = new FormData();
		$data.append("RhNGJhMnZvOG51Y2FtcnBrMWlqcWg0bz", Service.stringify(id))
		$data.append("tqNmhkZmY2ajFrYWY1NWA5bGBjd2NzcD", Service.stringify(name))

		return await fetch(Service.toURL("FycnI1bWhvOHF1bmA4eD9oZWZ4eXZzYW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async setWidth(id: string, width: number): Promise<void> {
		const $data = new FormData();
		$data.append("JzeHs0bDh0NG54cGRodm04cWN6MXViam", Service.stringify(id))
		$data.append("w5OXc3ZGhoeWZpdDF2NjN3NGl2dzR3OG", Service.stringify(width))

		return await fetch(Service.toURL("JicXZkOXJkMjU4dzFhN3NkNWpndXNocG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async editRoute(id: string, path: string): Promise<void> {
		const $data = new FormData();
		$data.append("JpbDFwdmVjZmF4MHgyMmcwbXBoZ2J3NH", Service.stringify(id))
		$data.append("NsN302NXZ4dzJiNWd4M2EwdWNiaTd5a2", Service.stringify(path))

		return await fetch(Service.toURL("JuODM4Znd0cjhmdT4xdnpzcnBqeDcxMm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async archive(id: string): Promise<void> {
		const $data = new FormData();
		$data.append("5jM250bjp0Z3Y0b2YzZH41aGR6bGtka3", Service.stringify(id))

		return await fetch(Service.toURL("VlbjRmY2JldGYydjdna2o0NXVzZT9jZH"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}
}

export class TradeService {
	async getValuation(id: string): Promise<ValuationViewModel> {
		const $data = new FormData();
		$data.append("hpOGF4ZDZiY2lhOTo3eGowM2V1dGhvbG", Service.stringify(id))

		return await fetch(Service.toURL("loMWA3dmBqbG1hNTE2MjR2ajZvNzUxM2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : ValuationViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async overwriteValuation(id: string, price: number): Promise<void> {
		const $data = new FormData();
		$data.append("d1ejZldmVzNnV2ejQzYnBnaWlkOW9ubn", Service.stringify(id))
		$data.append("NneWRjbzNpbnY5azhka382ZDgwdjd0dT", Service.stringify(price))

		return await fetch(Service.toURL("EwbDZndWloZHl2bmIzZGIwcmNpbGRzNn"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async compileAssets(id: string): Promise<Array<AssetViewModel>> {
		const $data = new FormData();
		$data.append("l6NWV2Y2FrNzo0bmI2bTduNmBic3E3aX", Service.stringify(id))

		return await fetch(Service.toURL("k0bXJoZmdpOHdpYTc4ZWUwZTozMTNhcW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : AssetViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class TrainService {
	async getRoute(code: string): Promise<TrainRouteViewModel> {
		const $data = new FormData();
		$data.append("1vbXJxM3FsajRzOHE4Y3h3azc3dXM0Ym", Service.stringify(code))

		return await fetch(Service.toURL("ZjcnJibH5xZzpjMD5tYWFxbjJzdWk5Zj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : TrainRouteViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getRoutes(): Promise<Array<TrainRouteViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("hsZXxsa2h0eG50MnVjazg1eHMyY3NiNW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : TrainRouteViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async saveRoute(route: TrainRouteViewModel): Promise<void> {
		const $data = new FormData();
		$data.append("k4dXhnbnd3aGRhNnRsZmlwZGlvMTU5cm", Service.stringify(route))

		return await fetch(Service.toURL("U2anMzaDB2dndnNjM0Zjg1cX84c2tjYn"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async saveRoutePath(routeId: string, path: string): Promise<void> {
		const $data = new FormData();
		$data.append("RqY3M1b2NsbGdyZnZhZ2pibGl6NGRkeW", Service.stringify(routeId))
		$data.append("BnN2twZGo5ZmBmZTJpcGFwYmc3bTZ5MX", Service.stringify(path))

		return await fetch(Service.toURL("FpZHU4NWUwbTJlNGkzdGNtdjhwd2l3Zj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async setOperator(routeId: string, operatorId: string): Promise<void> {
		const $data = new FormData();
		$data.append("IxZHhlem0yOWYwOWV2MnZrYm85YmRhcX", Service.stringify(routeId))
		$data.append("E0cWN0cHRhczh1YXVycmc1MjJycXRtb2", Service.stringify(operatorId))

		return await fetch(Service.toURL("lmNThhdDtzaHxwb3FnM3poMWJkMXRlbW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async register(path: string, code: string, color: string, textColor: string, name: string): Promise<void> {
		const $data = new FormData();
		$data.append("EwanloangzanlyZWg1YTNwdzJjcWg3eT", Service.stringify(path))
		$data.append("hnMXdzZWg0NXJqdjlkaDY0cnl3d3R2NH", Service.stringify(code))
		$data.append("54ZWt0OTE1a2lmaW1ya3VsMWBmbTY1eW", Service.stringify(color))
		$data.append("ZvZnNiaWdpZmNtejpsODg0dmkwa3VkdT", Service.stringify(textColor))
		$data.append("J5c2Fob3Z0eGRxZGZmc3M4aWQ4ZGJmc2", Service.stringify(name))

		return await fetch(Service.toURL("l3Y2JsdHpocTpya3xpaDVkdDN4ZnczbT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async registerStation(id: string): Promise<PropertyTrainStationViewModel> {
		const $data = new FormData();
		$data.append("U1YWt6MjY0aW02aGhjbW9scX4wYXkxbW", Service.stringify(id))

		return await fetch(Service.toURL("FrcWg1YmdrMWZkaWZsMDI4YntmcHJwbX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : PropertyTrainStationViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async addStop(routeId: string, stationId: string): Promise<void> {
		const $data = new FormData();
		$data.append("A4MXx3Z3podXVycjRqdmhuZWF1cDhpem", Service.stringify(routeId))
		$data.append("QzOTEzaGlsdTMyZ2JnZDIydnR5NjU5Y3", Service.stringify(stationId))

		return await fetch(Service.toURL("Q4ejpmY2hkeXA1bnlodHNjaTd2eX03a2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async removeStop(stopId: string): Promise<void> {
		const $data = new FormData();
		$data.append("VvMmZ4N3F6Y253dmRuMTJxMWA2cGV0cn", Service.stringify(stopId))

		return await fetch(Service.toURL("BicGs0M39ub2JqNDFndTN0cWl6ZmRxZ2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async getStations(): Promise<Array<TrainStationViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("N2YnloZWZwdGJ3M2pjZ3JidnM2eDE1d2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : TrainStationViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getClasses(): Promise<Array<TrainRouteClassViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("FiMWtnMjUwemVzeXJidGR1YW00cHQ3MG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : TrainRouteClassViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async setClass(routeId: string, classId: string): Promise<void> {
		const $data = new FormData();
		$data.append("11emJvM2Frbmx5en5oMjM3ZHJ6MDYzaG", Service.stringify(routeId))
		$data.append("tneGluemR2bXU2OTxsZz8zeWRoeHVxZm", Service.stringify(classId))

		return await fetch(Service.toURL("ZzZ3E2aGF5MWUyMnhweGVicmIzZngyMm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async getTrafficSamples(): Promise<Array<TrafficAnalysisSampleViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("hncHB4N3FsZX1xa2I2bHF6amRycz1yOX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : TrafficAnalysisSampleViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}

export class VoteService {
	async propse(title: string, description: string, scopeId: string): Promise<void> {
		const $data = new FormData();
		$data.append("NvNTIza3xkcng5NmJtYjEyNDdyeXY4YW", Service.stringify(title))
		$data.append("poejUyZzFjZzZzazt0ZTp3MWR2cGw4a2", Service.stringify(description))
		$data.append("ZucHVmaT11a3Y5Y3djZ2k5bWtiMTlsOG", Service.stringify(scopeId))

		return await fetch(Service.toURL("I0OWJncGF1dj1jbTozOXVkMjFxcmFua2"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async getScopes(): Promise<Array<DistrictViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("JqcXhvb2FydTNjeHE2ZWZhdWVrZjhiMm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : DistrictViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getBills(): Promise<Array<BillViewModel>> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("pvbjJ4Ym91ZG00M3VrbWJqNGZnam5pdT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : BillViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getBill(tag: string): Promise<BillViewModel> {
		const $data = new FormData();
		$data.append("Fib2NuZnZkNmZtYWFrNXQ0c3YycWRvZm", Service.stringify(tag))

		return await fetch(Service.toURL("lvYzVhcjphcH5zdWR4dTd0ZWgyMmBtem"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : BillViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getTicker(id: string): Promise<Array<VoteTickerViewModel>> {
		const $data = new FormData();
		$data.append("hycXx5eXl3dTJ4dH0xYjVvemlqYjZtOH", Service.stringify(id))

		return await fetch(Service.toURL("Eyc2NzMHxxY2IyaGR6YTE4bmM5Mmwwcj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : VoteTickerViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getImpression(id: string, pro: boolean): Promise<VoteViewModel> {
		const $data = new FormData();
		$data.append("5uYnR5djpvMWNnYTFjNDJ3d2JxNjc1Z3", Service.stringify(id))
		$data.append("E3eXV1aXhyaXd5Zz16Z2s2azJuMWkyc2", Service.stringify(pro))

		return await fetch(Service.toURL("VqbGQ2eTNiNWVxOHdhZXBwNHczZGUzcW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : VoteViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getOpenHonestium(): Promise<OpenHonestiumViewModel> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("ZnMX5maWdxbWJyMnx5NnM0M2FoczdmYm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : OpenHonestiumViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async saveHonestium(id: string, answer: string): Promise<void> {
		const $data = new FormData();
		$data.append("NpY3hlNzVnbjk0MW0wM3M4ZjVlaTluNn", Service.stringify(id))
		$data.append("JkbjNpOTRqbmN6dH82NTdiZW5qbXc3cX", Service.stringify(answer))

		return await fetch(Service.toURL("dzZz52YnI1Mn5nZjFscHl0Z2dqbDhhYX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async submitHonestium(id: string): Promise<void> {
		const $data = new FormData();
		$data.append("JsMjxrNWRqNGZ4ZXViaGFxaWZwOWhncG", Service.stringify(id))

		return await fetch(Service.toURL("k0djR0dHRmbTN4ZzkxaWg5bzdjeXJqMT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}
}

export class WaterBodyService {
	async getWaterBody(tag: string): Promise<WaterBodyViewModel> {
		const $data = new FormData();
		$data.append("F2enx1eWdqMGZqZGQ1eTdjbjRreGRldz", Service.stringify(tag))

		return await fetch(Service.toURL("l3bm02aGUwcmZidXk1bTc2NDBjODZxcn"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : WaterBodyViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getFillHistory(id: string): Promise<WaterBodyFillHistoryModel> {
		const $data = new FormData();
		$data.append("dodGRzd2F6aDJ3c3xzamFpaDs2ZGQ0bX", Service.stringify(id))

		return await fetch(Service.toURL("xjYmFidWV3dzlwNnB6b3QwcXZibzFlbX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : WaterBodyFillHistoryModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async createWaterBody(shape: string, name: string): Promise<string> {
		const $data = new FormData();
		$data.append("k1OHE0eWYwbWJjM2EwcTZpNTlreGd1eH", Service.stringify(shape))
		$data.append("1pdnUwNGE4MGd0M2gxZGc0aGQ4YnF4dz", Service.stringify(name))

		return await fetch(Service.toURL("c1OWgxM3cyamd5ZzNhMDRncmR5aGZjaH"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async addArea(id: string, shape: string): Promise<void> {
		const $data = new FormData();
		$data.append("ByZnU3am14ZHhzMGVnb2huazhuanxrdm", Service.stringify(id))
		$data.append("NxczV2dTQ5a2NuY3k5YzVnYWY5ejVwcG", Service.stringify(shape))

		return await fetch(Service.toURL("Z2N2FlOGd4eXFxeTd6cWdxOWhrbTFqaG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async rename(id: string, name: string): Promise<void> {
		const $data = new FormData();
		$data.append("NmdGFuYzU2dnR5YTlmYz4ya2ZzMzg2bG", Service.stringify(id))
		$data.append("gwM2JoMHZhd3Fub3Boamg3Nng2ZmlmMW", Service.stringify(name))

		return await fetch(Service.toURL("lzeXBpN3ZkNzh2ZDRjcG52a2V5NGp1cm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async archive(id: string): Promise<void> {
		const $data = new FormData();
		$data.append("Z4MWJvMmducnpkb2Y0ej5xMnhlaGB4NT", Service.stringify(id))

		return await fetch(Service.toURL("o0bTloejIzYWlzcDc0cXBjMTwyYnc1cG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}

	async unarchive(id: string): Promise<void> {
		const $data = new FormData();
		$data.append("dpeH9sdG05MXI4Zm81dWEzaXJvcGMxOW", Service.stringify(id))

		return await fetch(Service.toURL("RiMWozZ3JmNGhvN3RvMTR0bzo4Z3FpbG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("error" in r) {
				throw new Error(r.error);
			}

			if ("aborted" in r) {
				throw new Error("request aborted by server");
			}
		});
	}
}

export class LoreService {
	async getTimeline(cutoff: Date): Promise<Array<LoreSummaryViewModel>> {
		const $data = new FormData();
		$data.append("V5NWMycmM3aHV4Z2J3ZGFwdHhzazt4Nm", Service.stringify(cutoff))

		return await fetch(Service.toURL("QzcWc0dDR4cmllb3dseWFkenE5cTJ3cG"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : LoreSummaryViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getLore(id: string): Promise<LoreViewModel> {
		const $data = new FormData();
		$data.append("QyOTxjZHRzc3Y5OTEwZnk3YXo5ZTh5cG", Service.stringify(id))

		return await fetch(Service.toURL("drb380dnZ0N2c0OHE1dnNoZzdpYTh6Zm"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : LoreViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getAnswer(id: string): Promise<LoreQueryViewModel> {
		const $data = new FormData();
		$data.append("Uzd2B5aG15Zjg1OW5xOHYyc3JmYzExbW", Service.stringify(id))

		return await fetch(Service.toURL("RzdX82MnVxd3l4OW52M2k5NWFwZDVlc3"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : LoreQueryViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async getProposal(id: string): Promise<LoreProposalViewModel> {
		const $data = new FormData();
		$data.append("luNWpodDB3OGRqNDEzN2kzOWYwMnJtaz", Service.stringify(id))

		return await fetch(Service.toURL("JndGZxdHNheXxmNjNjY2J2Z3FsczR0cj"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : LoreProposalViewModel["$build"](d);
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async prepareNext(): Promise<string> {
		const $data = new FormData();
		

		return await fetch(Service.toURL("llNXV4ZmRyZzA5bGNkeHkwNzNraHB1NW"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async answer(question: string): Promise<string> {
		const $data = new FormData();
		$data.append("lqZTE4ajphOXZsYWRkY2djeWBiYTpmZW", Service.stringify(question))

		return await fetch(Service.toURL("Q4cH9zc2V6ZWc4ZzI3eWg1cXowdjlodz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async propose(title: string, context: string): Promise<string> {
		const $data = new FormData();
		$data.append("Ntc2Mxbm8zMThnNXtxbGJibH9yaXlhNH", Service.stringify(title))
		$data.append("dsdHEyY2hpdDY0cmk5MzFibDFqOXpvdT", Service.stringify(context))

		return await fetch(Service.toURL("Zhbnt5a3dsZjJydzRpMHBuamJ3dHBpeT"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async expand(baseId: string): Promise<Array<LoreProposalViewModel>> {
		const $data = new FormData();
		$data.append("ZtZnRmN3lxbWN2NXhza3Q3ZmNhaGJyNm", Service.stringify(baseId))

		return await fetch(Service.toURL("Znc2k2MnNrdDA1MnlwbmJtMjQzaHlrOX"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d.map(d => d === null ? null : LoreProposalViewModel["$build"](d));
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}

	async acceptProposal(id: string): Promise<string> {
		const $data = new FormData();
		$data.append("dsaWxsbXI3NDVyMHV2cHcxb3hzdGIwaW", Service.stringify(id))

		return await fetch(Service.toURL("5sMndnOXxqM29zcGRqM2dzanNrbTg2Mz"), {
			method: "post",
			credentials: "include",
			body: $data
		}).then(res => res.json()).then(r => {
			if ("data" in r) {
				const d = r.data;

				return d === null ? null : `${d}`;
			} else if ("aborted" in r) {
				throw new Error("request aborted by server");
			} else if ("error" in r) {
				throw new Error(r.error);
			}
		});
	}
}