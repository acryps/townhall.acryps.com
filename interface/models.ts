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

export interface BoroughSummaryModel {
    activeBoundary: BoroughBoundaryShapeModel;
	district: DistrictSummaryModel;
	banner: string;
	color: string;
	contextTagline: string;
	id: string;
	incorporation: Date;
	name: string;
	tag: string;
}

export interface BoroughViewModel {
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
}

export interface BridgeViewModel {
    id: string;
	name: string;
	path: string;
}

export interface CompanySummaryModel {
    banner: string;
	id: string;
	name: string;
	purpose: string;
	tag: string;
	type: CompanyType;
}

export interface OfficeSummaryModel {
    property: PropertySummaryModel;
	id: string;
	name: string;
}

export interface OfficeCapacityViewModel {
    id: string;
	issued: Date;
	size: number;
}

export interface HistoryEntryViewModel {
    name: string;
	date: Date;
}

export interface PlayerViewModel {
    id: string;
	username: string;
}

export interface PropertyTypeViewModel {
    code: string;
	color: string;
	id: string;
	name: string;
}

export interface PropertySummaryModel {
    activePlotBoundary: PlotBoundaryShapeModel;
	borough: BoroughSummaryModel;
	historicListingGrade: HistoricListingGradeViewModel;
	type: PropertyTypeViewModel;
	created: Date;
	deactivated: Date;
	id: string;
	name: string;
}

export interface PropertyOverviewModel {
    activePlotBoundary: PlotBoundaryShapeModel;
	borough: BoroughSummaryModel;
	type: PropertyTypeViewModel;
	id: string;
	name: string;
}

export interface PropertyViewModel {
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
}

export interface PropertyOwnerViewModel {
    aquiredValuation: ValuationSummaryModel;
	owner: LegalEntityViewModel;
	aquired: Date;
	id: string;
	share: number;
	sold: Date;
}

export interface PropertyDwellingViewModel {
    tenants: TenantViewModel[];
	id: string;
}

export interface TenantViewModel {
    inhabitant: ResidentSummaryModel;
	end: Date;
	id: string;
	start: Date;
}

export interface SquareViewModel {
    boundaries: SquareBoundarySummaryModel[];
	activeBoundaryId: string;
	id: string;
	name: string;
	tag: string;
}

export interface SquareBoundarySummaryModel {
    changeComment: string;
	created: Date;
	id: string;
	shape: string;
}

export interface FilledSquarePlotModel {
    shape: string;
}

export interface FilledSquareSummaryModel {
    plots: FilledSquarePlotModel[];
	created: Date;
	id: string;
}

export interface SquareFillHistoryModel {
    fills: FilledSquareSummaryModel[];
	activeFillId: string;
}

export interface StreetViewModel {
    routes: StreetRouteSummaryModel[];
	activeRouteId: string;
	id: string;
	name: string;
	shortName: string;
	size: number;
}

export interface StreetRouteSummaryModel {
    changeComment: string;
	created: Date;
	id: string;
	path: string;
}

export interface FilledStreetPlotModel {
    shape: string;
}

export interface FilledStreetSummaryModel {
    plots: FilledStreetPlotModel[];
	created: Date;
	id: string;
}

export interface StreetFillHistoryModel {
    fills: FilledStreetSummaryModel[];
	activeFillId: string;
}

export interface WaterBodyViewModel {
    areas: WaterBodyAreaViewModel[];
	id: string;
	name: string;
	tag: string;
}

export interface WaterBodyAreaViewModel {
    archived: Date;
	created: Date;
	id: string;
	shape: string;
}

export interface FilledWaterBodyPlotModel {
    shape: string;
}

export interface FilledWaterBodySummaryModel {
    plots: FilledWaterBodyPlotModel[];
	created: Date;
	id: string;
}

export interface WaterBodyFillHistoryModel {
    fills: FilledWaterBodySummaryModel[];
	activeFillId: string;
}

export interface WorkOfferSummaryModel {
    closed: Date;
	count: number;
	id: string;
	title: string;
}

export interface WorkContractSummaryModel {
    canceled: Date;
	dailySalary: number;
	id: string;
	signed: Date;
}

export interface BoroughBoundaryShapeModel {
    id: string;
	shape: string;
}

export interface ChangeFrameViewModel {
    hash: string;
	captured: Date;
}

export interface CityViewModel {
    centerX: number;
	centerY: number;
	description: string;
	id: string;
	incorporated: Date;
	mainImpressionId: string;
	name: string;
}

export interface EpochTimelineModel {
    end: Date;
	id: string;
	offset: number;
	rate: number;
	start: Date;
}

export interface PlayerPositionViewModel {
    id: string;
	x: number;
	y: number;
	time: Date;
	username: string;
}

export interface HistoricListingGradeViewModel {
    description: string;
	grade: number;
	id: string;
	name: string;
}

export interface PropertyHistoricListingModifierViewModel {
    historicListingModifier: HistoricListingModifierViewModel;
	id: string;
}

export interface HistoricListingModifierViewModel {
    description: string;
	id: string;
	name: string;
	shortName: string;
}

export interface ImpressionViewModel {
    id: string;
	title: string;
}

export interface ItemContextSummaryModel {
    id: string;
	itemId: string;
	name: string;
	tagline: string;
}

export interface ItemContextLinkViewModel {
    target: ItemContextSummaryModel;
	connection: string;
	id: string;
}

export interface ItemContextFragmentViewModel {
    content: string;
	id: string;
	rank: ItemContextLinkRank;
	title: string;
}

export interface LawHouseSessionSummaryModel {
    scope: DistrictViewModel;
	ended: Date;
	id: string;
	started: Date;
}

export interface LawHouseSessionaryViewModel {
    resident: ResidentSummaryModel;
	id: string;
}

export interface LawHouseSessionProtocolViewModel {
    person: ResidentSummaryModel;
	id: string;
	message: string;
	said: Date;
}

export interface LegalEntityViewModel {
    borough: BoroughSummaryModel;
	company: CompanySummaryModel;
	resident: ResidentSummaryModel;
	id: string;
	referenceCount: number;
	state: boolean;
}

export interface ResidentAssessmentParameterDistributionViewModel {
    assessmentCount: number;
	id: string;
	prompt: string;
	high: string;
	ranges: string;
	low: string;
}

export interface NameFrequencyViewModel {
    name: string;
	count: number;
}

export interface ResidentSummaryModel {
    birthday: Date;
	familyName: string;
	givenName: string;
	id: string;
	tag: string;
}

export interface ResidentViewModel {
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
}

export interface ResidentAssessmentViewModel {
    parameter: ResidentAssessmentParameterViewModel;
	confidence: number;
	id: string;
	value: number;
}

export interface ResidentAssessmentParameterViewModel {
    high: string;
	id: string;
	low: string;
	name: string;
	prompt: string;
}

export interface ResidentAssessmentMatchViewModel {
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
}

export interface ResidentRelationViewModel {
    initiator: ResidentSummaryModel;
	peer: ResidentSummaryModel;
	bonded: Date;
	conflict: string;
	connection: string;
	ended: Date;
	id: string;
	purpose: string;
}

export interface DwellingViewModel {
    property: PropertySummaryModel;
	id: string;
}

export interface TenancyViewModel {
    dwelling: DwellingViewModel;
	end: Date;
	id: string;
	start: Date;
}

export interface ResidentEventViewModel {
    id: string;
	timestamp: Date;
	action: string;
	detail: string;
}

export interface ResidentTickerModel {
    id: string;
	timestamp: Date;
	primaryResidentId: string;
	action: string;
}

export interface AskViewModel {
    id: string;
	posted: Date;
	price: number;
	quantity: number;
}

export interface BidViewModel {
    id: string;
	posted: Date;
	price: number;
	quantity: number;
}

export interface CommoditySummaryModel {
    tradingUnit: TradingUnitViewModel;
	iconId: string;
	id: string;
	name: string;
	symbol: string;
	tag: string;
}

export interface CommodityCategorySummaryModel {
    id: string;
	name: string;
}

export interface StockSeedRuleViewModel {
    parameter: ResidentAssessmentParameterViewModel;
	id: string;
	operation: StockSeedRuleOperation;
	parameterMaximum: number;
	parameterMinimum: number;
	property: StockSeedRuleProperty;
	valueMaximum: number;
	valueMinimum: number;
}

export interface MarketCycleSummaryModel {
    closed: Date;
	id: string;
	opened: Date;
	riskAppetite: number;
}

export interface CommodityRatingViewModel {
    commodity: CommoditySummaryModel;
	commercialDemand: number;
	commercialStockSize: number;
	id: string;
	price: number;
	retailDemand: number;
	retailStockSize: number;
}

export interface CommodityRatingChartModel {
    cycle: MarketCycleChartModel;
	commercialDemand: number;
	commercialStockSize: number;
	id: string;
	price: number;
	retailDemand: number;
	retailStockSize: number;
}

export interface MarketCycleChartModel {
    id: string;
	opened: Date;
}

export interface CommoditySheetViewModel {
    price: number;
	change: number;
	tag: string;
	name: string;
	unit: string;
}

export interface StockViewModel {
    commodity: CommoditySummaryModel;
	quantity: number;
	quality: number;
	source: string;
}

export interface StockSeedViewModel {
    commodity: CommoditySummaryModel;
	quantity: number;
	sourceName: string;
	sourceQuantity: string;
	sourceReason: string;
}

export interface CommoditySymbolTickerViewModel {
    price: number;
	symbol: string;
	direction: string;
}

export interface TradingUnitViewModel {
    baseUnit: string;
	format: string;
	id: string;
	name: string;
	shorthands: string;
	whole: boolean;
}

export interface MetricTagViewModel {
    id: string;
	tag: string;
}

export interface MetricValueViewModel {
    elapsed: number;
	formatted: string;
	id: string;
	updated: Date;
	value: number;
}

export interface MilitaryUnitSummaryModel {
    banner: string;
	code: string;
	disbanded: Date;
	id: string;
	name: string;
	parentId: string;
}

export interface OracleProposalSummaryModel {
    id: string;
	lore: string;
}

export interface PlanSummaryModel {
    author: LegalEntityViewModel;
	id: string;
	name: string;
	tag: string;
}

export interface PlanShapeViewModel {
    archived: Date;
	closed: boolean;
	fill: string;
	id: string;
	label: string;
	path: string;
	stroke: string;
}

export interface BuildingShapeModel {
    boundary: string;
	id: string;
}

export interface MilitaryFacilityViewModel {
    property: PropertySummaryModel;
	unit: MilitaryUnitSummaryModel;
	closed: Date;
	id: string;
	name: string;
	opened: Date;
}

export interface PlotBoundaryShapeModel {
    id: string;
	shape: string;
}

export interface ArticleNewstickerModel {
    id: string;
	published: Date;
	title: string;
}

export interface ArticlePreviewModel {
    images: ArticleImageViewModel[];
	oracleProposal: OracleProposalSummaryModel;
	publication: PublicationSummaryModel;
	body: string;
	id: string;
	published: Date;
	title: string;
}

export interface ArticleOpinionViewModel {
    author: ResidentSummaryModel;
	comment: string;
	commented: Date;
	id: string;
}

export interface ArticleImageViewModel {
    caption: string;
	id: string;
}

export interface DraftSummaryModel {
    publication: PublicationSummaryModel;
	draft: string;
	id: string;
	title: string;
}

export interface DraftAnswerViewModel {
    content: string;
	id: string;
	orderIndex: number;
}

export interface DraftQuestionViewModel {
    answers: DraftAnswerViewModel[];
	answerId: string;
	detail: string;
	id: string;
	orderIndex: number;
	question: string;
}

export interface PublicationSummaryModel {
    company: CompanySummaryModel;
	description: string;
	id: string;
	name: string;
	tag: string;
}

export interface ChatInteractionViewModel {
    containsInformationRequest: boolean;
	id: string;
	question: string;
	responded: Date;
	response: string;
}

export interface QueuedTaskViewModel {
    name: string;
	urgent: boolean;
	usesWorker: boolean;
	enabled: boolean;
	running: boolean;
	nextRunAt: number;
	lastStartedAt: number;
	lastError: string;
	logs: string;
}

export interface AssetViewModel {
    id: string;
	name: string;
	value: number;
}

export interface ValuationSummaryModel {
    id: string;
	price: number;
}

export interface TrafficAnalysisSampleViewModel {
    id: string;
	tag: string;
	givenName: string;
	familyName: string;
	purpose: string;
	path: string;
}

export interface TrainStationExitViewModel {
    station: TrainStationViewModel;
	id: string;
	inbound: boolean;
	position: string;
}

export interface TrainRouteClassViewModel {
    id: string;
	name: string;
	stopDwellTimeSeconds: number;
	trainSpeedUnitsPerSecond: number;
}

export interface TrainRouteSummaryModel {
    class: TrainRouteClassViewModel;
	closed: Date;
	code: string;
	color: string;
	id: string;
	name: string;
	opened: Date;
	textColor: string;
}

export interface TrainRoutePathViewModel {
    id: string;
	path: string;
}

export interface TrainStationViewModel {
    property: PropertySummaryModel;
	id: string;
	name: string;
}

export interface PropertyTrainStationViewModel {
    stops: StationTrainStopViewModel[];
	id: string;
	name: string;
}

export interface TrainStopViewModel {
    closed: Date;
	id: string;
	name: string;
	opened: Date;
	stationId: string;
	trackPosition: string;
}

export interface StationTrainStopViewModel {
    route: TrainRouteViewModel;
	closed: Date;
	downPlatform: string;
	id: string;
	name: string;
	opened: Date;
	upPlatform: string;
}

export interface BillViewModel {
    honestiums: HonestiumViewModel[];
	scope: DistrictViewModel;
	certified: Date;
	description: string;
	id: string;
	pro: boolean;
	summary: string;
	tag: string;
	title: string;
}

export interface HonestiumViewModel {
    answer: string;
	answered: Date;
	id: string;
	pro: boolean;
	question: string;
}

export interface DistrictSummaryModel {
    id: string;
	includeInMinimap: boolean;
	name: string;
}

export interface OpenHonestiumViewModel {
    bill: BillViewModel;
	answer: string;
	id: string;
	pro: boolean;
	question: string;
}

export interface VoteViewModel {
    id: string;
	pro: boolean;
	reason: string;
	submitted: Date;
}

export interface VoteTickerViewModel {
    pro: boolean;
	submitted: Date;
}

export interface LoreSummaryViewModel {
    facts: string;
	id: string;
	source: string;
	timestamp: Date;
	title: string;
}

export interface LoreProposalViewModel {
    context: string;
	id: string;
	title: string;
	valid: boolean;
	validation: string;
}

export interface LoreQueryViewModel {
    sources: LoreQuerySourceViewModel[];
	answer: string;
	id: string;
	question: string;
}

export interface LoreQuerySourceViewModel {
    lore: LoreSummaryViewModel;
	id: string;
	relation: string;
}

export interface CompanyViewModel {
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
}

export interface OfficeViewModel {
    company: CompanySummaryModel;
	capacityGrants: OfficeCapacityViewModel[];
	workOffers: WorkOfferSummaryModel[];
	property: PropertySummaryModel;
	id: string;
	name: string;
}

export interface OfficeEmployeeModel {
    company: CompanySummaryModel;
	property: PropertySummaryModel;
	id: string;
	name: string;
}

export interface WorkOfferEmplymentModel {
    office: OfficeEmployeeModel;
	closed: Date;
	count: number;
	id: string;
	title: string;
}

export interface WorkOfferViewModel {
    workContracts: WorkContractViewModel[];
	office: OfficeViewModel;
	closed: Date;
	count: number;
	dailySalary: number;
	id: string;
	offered: Date;
	task: string;
	title: string;
}

export interface WorkContractViewModel {
    worker: ResidentSummaryModel;
	canceled: Date;
	dailySalary: number;
	id: string;
	match: string;
	signed: Date;
}

export interface WorkContractEmploymentModel {
    offer: WorkOfferEmplymentModel;
	canceled: Date;
	dailySalary: number;
	id: string;
	signed: Date;
}

export interface BoroughBoundarySummaryModel {
    changeComment: string;
	created: Date;
	id: string;
	shape: string;
}

export interface EpochViewModel {
    description: string;
	end: Date;
	id: string;
	name: string;
	offset: number;
	rate: number;
	start: Date;
}

export interface ItemContextViewModel {
    links: ItemContextLinkViewModel[];
	id: string;
	itemId: string;
	name: string;
	summary: string;
	tagline: string;
	updated: Date;
}

export interface ItemContextBacklinkViewModel {
    source: ItemContextSummaryModel;
	target: ItemContextSummaryModel;
	connection: string;
	id: string;
}

export interface LawHouseSessionViewModel {
    scope: DistrictViewModel;
	protocol: LawHouseSessionProtocolViewModel[];
	sessionaries: LawHouseSessionaryViewModel[];
	ended: Date;
	id: string;
	started: Date;
}

export interface CommodityAskViewModel {
    asker: LegalEntityViewModel;
	id: string;
	posted: Date;
	price: number;
	quantity: number;
}

export interface TraderAskViewModel {
    commodity: CommoditySummaryModel;
	id: string;
	posted: Date;
	price: number;
	quantity: number;
}

export interface CommodityBidViewModel {
    bidder: LegalEntityViewModel;
	id: string;
	posted: Date;
	price: number;
	quantity: number;
}

export interface TraderBidViewModel {
    commodity: CommoditySummaryModel;
	id: string;
	posted: Date;
	price: number;
	quantity: number;
}

export interface CommodityViewModel {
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
}

export interface MarketCycleViewModel {
    closed: Date;
	context: string;
	id: string;
	opened: Date;
	riskAppetite: number;
}

export interface MetricViewModel {
    description: string;
	id: string;
	name: string;
	tag: string;
}

export interface MetricListValueViewModel {
    metric: MetricTagViewModel;
	elapsed: number;
	formatted: string;
	id: string;
	updated: Date;
	value: number;
}

export interface MilitaryUnitViewModel {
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
}

export interface OracleProposalViewModel {
    entity: LegalEntityViewModel;
	id: string;
	lore: string;
}

export interface PlanViewModel {
    author: LegalEntityViewModel;
	shapes: PlanShapeViewModel[];
	description: string;
	id: string;
	name: string;
	tag: string;
}

export interface BuildingSummaryModel {
    archived: Date;
	boundary: string;
	created: Date;
	id: string;
	name: string;
}

export interface PlotBoundarySummaryModel {
    changeComment: string;
	created: Date;
	id: string;
	shape: string;
}

export interface ArticleViewModel {
    images: ArticleImageViewModel[];
	opinions: ArticleOpinionViewModel[];
	oracleProposal: OracleProposalSummaryModel;
	publication: PublicationSummaryModel;
	body: string;
	id: string;
	published: Date;
	title: string;
}

export interface DraftReviewViewModel {
    draftQuestions: DraftQuestionViewModel[];
	publication: PublicationSummaryModel;
	draft: string;
	id: string;
	interpreted: Date;
	published: Date;
	title: string;
}

export interface PublicationViewModel {
    company: CompanySummaryModel;
	articles: ArticlePreviewModel[];
	description: string;
	id: string;
	incorporation: Date;
	name: string;
	tag: string;
}

export interface ValuationViewModel {
    issuer: LegalEntityViewModel;
	description: string;
	estimated: Date;
	id: string;
	item: string;
	price: number;
}

export interface TrainRouteViewModel {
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
}

export interface DistrictViewModel {
    id: string;
	includeInMinimap: boolean;
	name: string;
	parentId: string;
}

export interface LoreViewModel {
    context: string;
	facts: string;
	id: string;
	source: string;
	timestamp: Date;
	title: string;
}