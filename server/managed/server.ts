import { BaseServer, ViewModel, Inject } from "vlserver";

import { Borough } from "././database";
import { DbContext } from "././database";
import { PlotBoundary } from "././database";
import { Property } from "././database";
import { Proxy } from "././../proxy";
import { BoroughViewModel } from "././../areas/borough.view";
import { BridgeViewModel } from "././../areas/bridge.view";
import { HistoryEntryViewModel } from "././../areas/history.view";
import { PropertyTypeViewModel } from "././../areas/property-type.view";
import { PropertySummaryModel } from "././../areas/property.summary";
import { PropertyOverviewModel } from "././../areas/property.view";
import { PropertyViewModel } from "././../areas/property.view";
import { StreetViewModel } from "././../areas/street.view";
import { WaterBodyViewModel } from "././../areas/water-body.view";
import { Point } from "././../../interface/point";
import { PropertyManager } from "././../areas/property/manager";
import { mapBaseTileSize } from "././../../interface/tile";
import { FillerTask } from "././../map/fill";
import { MapService } from "././../areas/map.service";
import { BoroughBoundary } from "././database";
import { BoroughSummaryModel } from "././../areas/borough.summary";
import { DistrictViewModel } from "././../areas/vote/district";
import { OfficeViewModel } from "././../areas/company.view";
import { BoroughService } from "././../areas/borough/service";
import { MapType } from "././database";
import { ChangeFrame } from "././../areas/change/frame";
import { ChangeFrameViewModel } from "././../areas/change/frame";
import { ChangeService } from "././../areas/change/index";
import { CityViewModel } from "././../areas/city/city";
import { CityService } from "././../areas/city/service";
import { Company } from "././database";
import { CompanyType } from "././database";
import { Office } from "././database";
import { OfficeCapacity } from "././database";
import { CompanySummaryModel } from "././../areas/company.view";
import { CompanyViewModel } from "././../areas/company.view";
import { WorkOfferViewModel } from "././../areas/work";
import { CompanyOfficeService } from "././../areas/company-office/service";
import { EpochTimelineModel } from "././../areas/epoch/epoch";
import { EpochViewModel } from "././../areas/epoch/epoch";
import { EpochService } from "././../areas/epoch/index";
import { PlayerViewModel } from "././../areas/player.view";
import { PlayerPositionViewModel } from "././../areas/game/position";
import { GameService } from "././../areas/game/game.service";
import { PropertyHistoricListingModifier } from "././database";
import { HistoricListingGradeViewModel } from "././../areas/history-listing/grade.view";
import { PropertyHistoricListingModifierViewModel } from "././../areas/history-listing/link.view";
import { HistoricListingModifierViewModel } from "././../areas/history-listing/modifier.view";
import { HistoricListingService } from "././../areas/history-listing/listing.service";
import { ImpressionViewModel } from "././../areas/impressions/impression";
import { ImpressionService } from "././../areas/impressions/service";
import { ItemContextTracker } from "././../context";
import { ItemContextBacklinkViewModel } from "././../areas/item-context/context";
import { ItemContextFragmentViewModel } from "././../areas/item-context/context";
import { ItemContextLinkViewModel } from "././../areas/item-context/context";
import { ItemContextViewModel } from "././../areas/item-context/context";
import { Annotator } from "././../annotate";
import { ItemContextService } from "././../areas/item-context/index";
import { LawHouseSessionSummaryModel } from "././../areas/law-house/session";
import { LawHouseSessionViewModel } from "././../areas/law-house/session";
import { LawHouseService } from "././../areas/law-house/service";
import { LegalEntityManager } from "././../areas/legal-entity/manager";
import { LegalEntityViewModel } from "././../areas/legal-entity";
import { LegalEntityReferenceCounter } from "././../areas/legal-entity/reference-counter";
import { LegalEntityService } from "././../areas/legal-entity/service";
import { Life } from "././../life";
import { ResidentAssessmentMatchViewModel } from "././../areas/life/resident";
import { ResidentEventViewModel } from "././../areas/life/resident";
import { ResidentRelationViewModel } from "././../areas/life/resident";
import { ResidentSummaryModel } from "././../areas/life/resident";
import { ResidentViewModel } from "././../areas/life/resident";
import { ResidentEventView } from "././database";
import { ResidentTickerModel } from "././../areas/life/ticker";
import { NameFrequency } from "././../areas/life/name-frequency";
import { NameFrequencyViewModel } from "././../areas/life/name-frequency";
import { ResidentAssessmentParameterDistributionViewModel } from "././../areas/life/assessment-distribution";
import { LifeService } from "././../areas/life/service";
import { CommoditySummaryModel } from "././../areas/market/commodity";
import { CommodityViewModel } from "././../areas/market/commodity";
import { CommodityRatingChartModel } from "././../areas/market/rating";
import { CommodityRatingViewModel } from "././../areas/market/rating";
import { TradingEntity } from "././../market/entity";
import { StockModel } from "././../areas/market/stock";
import { StockSeedViewModel } from "././../areas/market/stock";
import { StockViewModel } from "././../areas/market/stock";
import { CommodityBidViewModel } from "././../areas/market/bid";
import { TraderBidViewModel } from "././../areas/market/bid";
import { CommodityAskViewModel } from "././../areas/market/ask";
import { TraderAskViewModel } from "././../areas/market/ask";
import { MarketCycleSummaryModel } from "././../areas/market/cycle";
import { MarketCycleViewModel } from "././../areas/market/cycle";
import { CommoditySymbolTickerViewModel } from "././../areas/market/ticker";
import { CommoditySheetViewModel } from "././../areas/market/sheet";
import { MarketService } from "././../areas/market/service";
import { MetricTracker } from "././../areas/metrics/tracker";
import { MetricListValueViewModel } from "././../areas/metrics/view";
import { MetricValueViewModel } from "././../areas/metrics/view";
import { MetricViewModel } from "././../areas/metrics/view";
import { BoroughMetricTracker } from "././../areas/metrics/tracker/borough";
import { MetricService } from "././../areas/metrics/service";
import { MilitaryFacility } from "././database";
import { MilitaryUnitSummaryModel } from "././../areas/military/unit";
import { MilitaryUnitViewModel } from "././../areas/military/unit";
import { MilitaryFacilityViewModel } from "././../areas/property/military-facility";
import { MiliatryService } from "././../areas/military/index";
import { Oracle } from "././../areas/oracle/generator";
import { Interpreter } from "././../life/interpreter";
import { SystemMessage } from "././../life/interpreter";
import { Language } from "././../life/language";
import { OracleProposalViewModel } from "././../areas/oracle/proposal";
import { OracleService } from "././../areas/oracle/index";
import { Plan } from "././database";
import { PlanShape } from "././database";
import { PlanViewModel } from "././../areas/plan/plan";
import { PlanService } from "././../areas/plan/index";
import { Building } from "././database";
import { Dwelling } from "././database";
import { PropertyOwner } from "././database";
import { Tenancy } from "././database";
import { Valuation } from "././database";
import { DwellingViewModel } from "././../areas/life/resident";
import { PropertyDwellingViewModel } from "././../areas/property.view";
import { PropertyOwnerViewModel } from "././../areas/property.view";
import { BuildingSummaryModel } from "././../areas/property/building";
import { PlotBoundarySummaryModel } from "././../areas/property/plot";
import { Shape } from "././../../interface/shape";
import { TradeManager } from "././../areas/trade/manager";
import { PropertyValueator } from "././../areas/trade/valuation/property";
import { Scheduler } from "././../scheduler";
import { TenancyRelocationTask } from "././../areas/property/relocate-all";
import { PropertyService } from "././../areas/property/service";
import { Article } from "././database";
import { ArticleImage } from "././database";
import { Publication } from "././database";
import { ArticleImageViewModel } from "././../areas/publication/article";
import { ArticleNewstickerModel } from "././../areas/publication/article";
import { ArticlePreviewModel } from "././../areas/publication/article";
import { ArticleViewModel } from "././../areas/publication/article";
import { PublicationSummaryModel } from "././../areas/publication/publication";
import { PublicationViewModel } from "././../areas/publication/publication";
import { DraftReviewViewModel } from "././../areas/publication/draft";
import { DraftSummaryModel } from "././../areas/publication/draft";
import { PublicationService } from "././../areas/publication/service";
import { ChatManager } from "././../areas/resident/chat/manager";
import { ChatInteractionViewModel } from "././../areas/resident/chat/interaction";
import { ChatService } from "././../areas/resident/chat/service";
import { QueuedTaskViewModel } from "././../areas/scheduler/view";
import { SchedulerService } from "././../areas/scheduler/service";
import { Square } from "././database";
import { SquareBoundary } from "././database";
import { SquareFillHistoryModel } from "././../areas/square.view";
import { SquareViewModel } from "././../areas/square.view";
import { SquareService } from "././../areas/square/service";
import { Street } from "././database";
import { StreetRoute } from "././database";
import { StreetFillHistoryModel } from "././../areas/street.view";
import { PlotBoundaryShapeModel } from "././../areas/property/plot";
import { StreetService } from "././../areas/street/service";
import { ValuationViewModel } from "././../areas/trade/valuation.view";
import { AssetViewModel } from "././../areas/trade/asset";
import { TradeService } from "././../areas/trade/service";
import { TrainRoute } from "././database";
import { TrainRoutePath } from "././database";
import { TrainStation } from "././database";
import { TrainStop } from "././database";
import { TrainRouteClassViewModel } from "././../areas/train/route.view";
import { TrainRouteViewModel } from "././../areas/train/route.view";
import { PropertyTrainStationViewModel } from "././../areas/train/station.view";
import { TrainStationViewModel } from "././../areas/train/station.view";
import { TrafficAnalysisSampleViewModel } from "././../areas/train/analysis.view";
import { TrafficAnalysisWorkerHandle } from "././../traffic";
import { TrainService } from "././../areas/train/train.service";
import { Bill } from "././database";
import { OpenHonestiumViewModel } from "././../areas/vote/honestium";
import { BillViewModel } from "././../areas/vote/bill";
import { VoteTickerViewModel } from "././../areas/vote/vote";
import { VoteViewModel } from "././../areas/vote/vote";
import { VoteService } from "././../areas/vote/service";
import { WaterBody } from "././database";
import { WaterBodyArea } from "././database";
import { WaterBodyFillHistoryModel } from "././../areas/water-body.view";
import { WaterBodyService } from "././../areas/water-body/service";
import { Lore } from "././database";
import { LoreProposal } from "././database";
import { LoreQuery } from "././database";
import { LoreQuerySource } from "././database";
import { ToolError } from "././../life/interpreter";
import { UserMessage } from "././../life/interpreter";
import { Time } from "././../../interface/time";
import { OpenAiInterpreterProvider } from "././../life/interpreter/provider/openai";
import { LoreSummaryViewModel } from "././../lore/lore";
import { LoreViewModel } from "././../lore/lore";
import { LoreQueryViewModel } from "././../lore/query";
import { LoreProposalViewModel } from "././../lore/proposal";
import { LoreService } from "././../lore/index";
import { OfficeSummaryModel } from "./../areas/company.view";
import { OfficeCapacityViewModel } from "./../areas/company.view";
import { TenantViewModel } from "./../areas/property.view";
import { SquareBoundarySummaryModel } from "./../areas/square.view";
import { FilledSquarePlotModel } from "./../areas/square.view";
import { FilledSquareSummaryModel } from "./../areas/square.view";
import { StreetRouteSummaryModel } from "./../areas/street.view";
import { FilledStreetPlotModel } from "./../areas/street.view";
import { FilledStreetSummaryModel } from "./../areas/street.view";
import { WaterBodyAreaViewModel } from "./../areas/water-body.view";
import { FilledWaterBodyPlotModel } from "./../areas/water-body.view";
import { FilledWaterBodySummaryModel } from "./../areas/water-body.view";
import { WorkOfferSummaryModel } from "./../areas/work";
import { WorkContractSummaryModel } from "./../areas/work";
import { BoroughBoundaryShapeModel } from "./../areas/borough/boundary";
import { ItemContextSummaryModel } from "./../areas/item-context/context";
import { LawHouseSessionaryViewModel } from "./../areas/law-house/session";
import { LawHouseSessionProtocolViewModel } from "./../areas/law-house/session";
import { ResidentAssessmentViewModel } from "./../areas/life/resident";
import { ResidentAssessmentParameterViewModel } from "./../areas/life/resident";
import { TenancyViewModel } from "./../areas/life/resident";
import { AskViewModel } from "./../areas/market/ask";
import { BidViewModel } from "./../areas/market/bid";
import { CommodityCategorySummaryModel } from "./../areas/market/commodity";
import { StockSeedRuleViewModel } from "./../areas/market/commodity";
import { MarketCycleChartModel } from "./../areas/market/rating";
import { TradingUnitViewModel } from "./../areas/market/unit";
import { MetricTagViewModel } from "./../areas/metrics/view";
import { OracleProposalSummaryModel } from "./../areas/oracle/proposal";
import { PlanSummaryModel } from "./../areas/plan/plan";
import { PlanShapeViewModel } from "./../areas/plan/plan";
import { BuildingShapeModel } from "./../areas/property/building";
import { ArticleOpinionViewModel } from "./../areas/publication/article";
import { DraftAnswerViewModel } from "./../areas/publication/draft";
import { DraftQuestionViewModel } from "./../areas/publication/draft";
import { ValuationSummaryModel } from "./../areas/trade/valuation.view";
import { TrainStationExitViewModel } from "./../areas/train/exit.view";
import { TrainRouteSummaryModel } from "./../areas/train/route.view";
import { TrainRoutePathViewModel } from "./../areas/train/route.view";
import { TrainStopViewModel } from "./../areas/train/stop.view";
import { StationTrainStopViewModel } from "./../areas/train/stop.view";
import { HonestiumViewModel } from "./../areas/vote/bill";
import { DistrictSummaryModel } from "./../areas/vote/district";
import { LoreQuerySourceViewModel } from "./../lore/query";
import { OfficeEmployeeModel } from "./../areas/company.view";
import { WorkOfferEmplymentModel } from "./../areas/work";
import { WorkContractViewModel } from "./../areas/work";
import { WorkContractEmploymentModel } from "./../areas/work";
import { BoroughBoundarySummaryModel } from "./../areas/borough/boundary";
import { Bridge } from "./../managed/database";
import { HistoryEntry } from "./../history";
import { Player } from "./../managed/database";
import { PropertyType } from "./../managed/database";
import { FilledSquarePlot } from "./../managed/database";
import { FilledSquare } from "./../managed/database";
import { FilledStreetPlot } from "./../managed/database";
import { FilledStreet } from "./../managed/database";
import { FilledWaterBodyPlot } from "./../managed/database";
import { FilledWaterBody } from "./../managed/database";
import { WorkOffer } from "./../managed/database";
import { WorkContract } from "./../managed/database";
import { City } from "./../managed/database";
import { Epoch } from "./../managed/database";
import { PlayerPositionView } from "./../managed/database";
import { HistoricListingGrade } from "./../managed/database";
import { HistoricListingModifier } from "./../managed/database";
import { Impression } from "./../managed/database";
import { ItemContext } from "./../managed/database";
import { ItemContextLink } from "./../managed/database";
import { ItemContextFragment } from "./../managed/database";
import { LawHouseSession } from "./../managed/database";
import { LawHouseSessionary } from "./../managed/database";
import { LawHouseSessionProtocol } from "./../managed/database";
import { LegalEntity } from "./../managed/database";
import { ResidentAssessmentParameterDistributionView } from "./../managed/database";
import { Resident } from "./../managed/database";
import { ResidentAssessment } from "./../managed/database";
import { ResidentAssessmentParameter } from "./../managed/database";
import { ResidentAssessmentMatchView } from "./../managed/database";
import { ResidentRelationship } from "./../managed/database";
import { TradeAsk } from "./../managed/database";
import { TradeBid } from "./../managed/database";
import { Commodity } from "./../managed/database";
import { CommodityCategory } from "./../managed/database";
import { StockSeedRule } from "./../managed/database";
import { MarketCycle } from "./../managed/database";
import { CommodityRating } from "./../managed/database";
import { CommoditySheetView } from "./../managed/database";
import { StockSeed } from "./../managed/database";
import { CommoditySymbolTickerView } from "./../managed/database";
import { CommodityTradingUnit } from "./../managed/database";
import { Metric } from "./../managed/database";
import { MetricValue } from "./../managed/database";
import { MilitaryUnit } from "./../managed/database";
import { OracleProposal } from "./../managed/database";
import { ArticleOpinion } from "./../managed/database";
import { ArticleDraftAnswer } from "./../managed/database";
import { ArticleDraftQuestion } from "./../managed/database";
import { ChatInteraction } from "./../managed/database";
import { QueuedTaskStatus } from "./../scheduler/index";
import { Asset } from "./../areas/trade/asset";
import { TrafficAnalysisSampleModel } from "./../areas/train/analysis.view";
import { TrainStationExit } from "./../managed/database";
import { TrainRouteClass } from "./../managed/database";
import { BillHonestium } from "./../managed/database";
import { District } from "./../managed/database";
import { Vote } from "./../managed/database";

Inject.mappings = {
	"MapService": {
		objectConstructor: MapService,
		parameters: ["DbContext","PropertyManager"]
	},
	"DbContext": {
		objectConstructor: DbContext,
		parameters: ["RunContext"]
	},
	"PropertyManager": {
		objectConstructor: PropertyManager,
		parameters: ["DbContext"]
	},
	"BoroughService": {
		objectConstructor: BoroughService,
		parameters: ["DbContext"]
	},
	"ChangeService": {
		objectConstructor: ChangeService,
		parameters: ["DbContext"]
	},
	"CityService": {
		objectConstructor: CityService,
		parameters: ["DbContext"]
	},
	"CompanyOfficeService": {
		objectConstructor: CompanyOfficeService,
		parameters: ["DbContext"]
	},
	"EpochService": {
		objectConstructor: EpochService,
		parameters: ["DbContext"]
	},
	"GameService": {
		objectConstructor: GameService,
		parameters: ["DbContext"]
	},
	"HistoricListingService": {
		objectConstructor: HistoricListingService,
		parameters: ["DbContext"]
	},
	"ImpressionService": {
		objectConstructor: ImpressionService,
		parameters: ["DbContext"]
	},
	"ItemContextService": {
		objectConstructor: ItemContextService,
		parameters: ["DbContext"]
	},
	"LawHouseService": {
		objectConstructor: LawHouseService,
		parameters: ["DbContext"]
	},
	"LegalEntityService": {
		objectConstructor: LegalEntityService,
		parameters: ["LegalEntityManager"]
	},
	"LegalEntityManager": {
		objectConstructor: LegalEntityManager,
		parameters: ["DbContext"]
	},
	"LifeService": {
		objectConstructor: LifeService,
		parameters: ["DbContext"]
	},
	"MarketService": {
		objectConstructor: MarketService,
		parameters: ["DbContext"]
	},
	"MetricService": {
		objectConstructor: MetricService,
		parameters: ["DbContext"]
	},
	"MiliatryService": {
		objectConstructor: MiliatryService,
		parameters: ["DbContext"]
	},
	"OracleService": {
		objectConstructor: OracleService,
		parameters: ["DbContext","LegalEntityManager"]
	},
	"PlanService": {
		objectConstructor: PlanService,
		parameters: ["DbContext"]
	},
	"PropertyService": {
		objectConstructor: PropertyService,
		parameters: ["DbContext","PropertyManager","TradeManager","LegalEntityManager","Scheduler"]
	},
	"TradeManager": {
		objectConstructor: TradeManager,
		parameters: ["DbContext"]
	},
	"Scheduler": {
		objectConstructor: Scheduler,
		parameters: []
	},
	"PublicationService": {
		objectConstructor: PublicationService,
		parameters: ["DbContext"]
	},
	"ChatService": {
		objectConstructor: ChatService,
		parameters: ["ChatManager"]
	},
	"ChatManager": {
		objectConstructor: ChatManager,
		parameters: ["DbContext","Life"]
	},
	"SchedulerService": {
		objectConstructor: SchedulerService,
		parameters: ["Scheduler"]
	},
	"SquareService": {
		objectConstructor: SquareService,
		parameters: ["DbContext"]
	},
	"StreetService": {
		objectConstructor: StreetService,
		parameters: ["DbContext"]
	},
	"TradeService": {
		objectConstructor: TradeService,
		parameters: ["DbContext","TradeManager"]
	},
	"TrainService": {
		objectConstructor: TrainService,
		parameters: ["DbContext"]
	},
	"VoteService": {
		objectConstructor: VoteService,
		parameters: ["DbContext"]
	},
	"WaterBodyService": {
		objectConstructor: WaterBodyService,
		parameters: ["DbContext"]
	},
	"LoreService": {
		objectConstructor: LoreService,
		parameters: ["DbContext"]
	}
};

export class ManagedServer extends BaseServer {
	prepareRoutes() {
		this.expose(
			"BkMD4zdnRzMTk1N3N0M3hsc3E3MHFwNz",
			{},
			inject => inject.construct(MapService),
			(controller, params) => controller.reviewNext(
				
			)
		);

		this.expose(
			"R2M2Z2Yjx4aGM4MzR1ZzcxdjI5Zzprbm",
			{},
			inject => inject.construct(MapService),
			(controller, params) => controller.getBoroughs(
				
			)
		);

		this.expose(
			"h1cnYwOHM0amNneXFtbHQ2M3NvYTU1am",
			{
			"IxYWZhMjR6Y3cwM2Q1cGRpb3A4YzFqaW": { type: "number", isArray: false, isOptional: false }
			},
			inject => inject.construct(MapService),
			(controller, params) => controller.getProperties(
				params["IxYWZhMjR6Y3cwM2Q1cGRpb3A4YzFqaW"]
			)
		);

		this.expose(
			"k1M2B2amlvbmR4OGRvcnJ2Zn55OGcybG",
			{},
			inject => inject.construct(MapService),
			(controller, params) => controller.getStreets(
				
			)
		);

		this.expose(
			"luMjgwbmc0MDFmNGEzZDNkbDcxOH04NG",
			{},
			inject => inject.construct(MapService),
			(controller, params) => controller.getWaterBodies(
				
			)
		);

		this.expose(
			"k3M2I0czloYWQzZT93N3pzemFzaGRiaW",
			{},
			inject => inject.construct(MapService),
			(controller, params) => controller.getBridges(
				
			)
		);

		this.expose(
			"YzdX1xaXlicD5la2kycXdvZ3dyYm03bz",
			{},
			inject => inject.construct(MapService),
			(controller, params) => controller.getLastChangeLocation(
				
			)
		);

		this.expose(
			"oyOTdvb2V4aXw3eHhsNXdyZnp4aGk1bD",
			{},
			inject => inject.construct(MapService),
			(controller, params) => controller.getHistory(
				
			)
		);

		this.expose(
			"MwNT15bTI5ZDNubmZ5dW96Nj9qeGVwd3",
			{},
			inject => inject.construct(MapService),
			(controller, params) => controller.getTubes(
				
			)
		);

		this.expose(
			"U2eWZwcW41MGJxZGVndzdjNnhmZXFhMT",
			{},
			inject => inject.construct(MapService),
			(controller, params) => controller.getPropertyTypes(
				
			)
		);

		this.expose(
			"d1NTdqcWBiMWE5ZHg3ZndyM2UzNnMwNm",
			{
			"VjYnVwc3k5aToyb3FtcDN4c3pnM2RlMW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MapService),
			(controller, params) => controller.getProperty(
				params["VjYnVwc3k5aToyb3FtcDN4c3pnM2RlMW"]
			)
		);

		this.expose(
			"tzNGZjM2B3Z3Z5dGp2bWRoY2VqcWF3YW",
			{
			"B2aHdob3JiN2VpcXc2Y2NnbnhyMXI1b3": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MapService),
			(controller, params) => controller.createProperty(
				params["B2aHdob3JiN2VpcXc2Y2NnbnhyMXI1b3"]
			)
		);

		this.expose(
			"J2c3hyNDQwNTdjeDs4c3htbWh2MWVnaG",
			{
			"Mya2ltZGltbjcyeHdjdGcydGVpZDgyNT": { type: BoroughViewModel, isArray: false, isOptional: false }
			},
			inject => inject.construct(MapService),
			(controller, params) => controller.createBorough(
				params["Mya2ltZGltbjcyeHdjdGcydGVpZDgyNT"]
			)
		);

		this.expose(
			"VsbndnaTI4bTllbnh0endpaHdkM3w1MD",
			{
			"YwNnJhZnZycjNzNGU3emQ0Y2RtNnhmZG": { type: StreetViewModel, isArray: false, isOptional: false }
			},
			inject => inject.construct(MapService),
			(controller, params) => controller.createStreet(
				params["YwNnJhZnZycjNzNGU3emQ0Y2RtNnhmZG"]
			)
		);

		this.expose(
			"A1bX53enB1cHV0cmQzNTYxdDgzaH10an",
			{
			"hnMjgxamVveGk2czR6YjQ2aHdxaGJsaG": { type: WaterBodyViewModel, isArray: false, isOptional: false }
			},
			inject => inject.construct(MapService),
			(controller, params) => controller.createWaterBody(
				params["hnMjgxamVveGk2czR6YjQ2aHdxaGJsaG"]
			)
		);

		this.expose(
			"F5djUwdW03bmAxcTlneDxoYXZiemU3Ym",
			{
			"pvYjBwMX5xNGhpb2FwYWRpeWJ6OHFteT": { type: PropertyViewModel, isArray: false, isOptional: false }
			},
			inject => inject.construct(MapService),
			(controller, params) => controller.saveProperty(
				params["pvYjBwMX5xNGhpb2FwYWRpeWJ6OHFteT"]
			)
		);

		this.expose(
			"dta2hmZGV4dHdhZnJ4YzVnZWp2djV2Y2",
			{
			"E0M2J3Ymt5cDY5ZWJnMHU1ZHo2YzUyc2": { type: PropertyViewModel, isArray: false, isOptional: false }
			},
			inject => inject.construct(MapService),
			(controller, params) => controller.archiveProperty(
				params["E0M2J3Ymt5cDY5ZWJnMHU1ZHo2YzUyc2"]
			)
		);

		this.expose(
			"ZsMjFkanx6MGp3OHl0Z2hmcGdnMXQ1cj",
			{
			"M5endlbjBxeGJtZHIwdzBudX12c3lrdG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(BoroughService),
			(controller, params) => controller.get(
				params["M5endlbjBxeGJtZHIwdzBudX12c3lrdG"]
			)
		);

		this.expose(
			"pwcTdkZWRzZnswcWY4cjgzZGR4b2NpN2",
			{
			"lqaTR5bWd5aXl1bXlvbmN3ZjIxNGQwMn": { type: "string", isArray: false, isOptional: false },
				"BsZmUxZ3lvdmhpbGtleHgxN3FkMGFrcj": { type: "string", isArray: false, isOptional: false },
				"h2cTNqeWQ2NWY5ZHI5NWxsMzB6ZXR0em": { type: "string", isArray: false, isOptional: false },
				"0xOTYybDBpMDgzaHgxbWJ2ZjR6bzIyYW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(BoroughService),
			(controller, params) => controller.register(
				params["lqaTR5bWd5aXl1bXlvbmN3ZjIxNGQwMn"],
				params["BsZmUxZ3lvdmhpbGtleHgxN3FkMGFrcj"],
				params["h2cTNqeWQ2NWY5ZHI5NWxsMzB6ZXR0em"],
				params["0xOTYybDBpMDgzaHgxbWJ2ZjR6bzIyYW"]
			)
		);

		this.expose(
			"dubThrbnV2dGQ5dz03OXNvdzp0d2Jjb2",
			{
			"lndmJ6N3puaDlmYzAwd3lsa2dhY390Nz": { type: "string", isArray: false, isOptional: false },
				"JpMmdvMGdjNmk0Z3NzY2gxc380YTNrZT": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(BoroughService),
			(controller, params) => controller.editBoundary(
				params["lndmJ6N3puaDlmYzAwd3lsa2dhY390Nz"],
				params["JpMmdvMGdjNmk0Z3NzY2gxc380YTNrZT"]
			)
		);

		this.expose(
			"J4amhucmNzdWdkM3gybmlvZjV4NnFodX",
			{},
			inject => inject.construct(BoroughService),
			(controller, params) => controller.list(
				
			)
		);

		this.expose(
			"hxczcwaDlrb2Jmc3k4MHRzOTc5cGY4dT",
			{},
			inject => inject.construct(BoroughService),
			(controller, params) => controller.listDistricts(
				
			)
		);

		this.expose(
			"F0c3JlYTJ0bmlmOH9ndmc1bzdncWp3bz",
			{
			"ppbnl3ZnRkZ2Y5ZzN6MzBveXQ0NnA2Yn": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(BoroughService),
			(controller, params) => controller.residentCount(
				params["ppbnl3ZnRkZ2Y5ZzN6MzBveXQ0NnA2Yn"]
			)
		);

		this.expose(
			"g2cTFyMzs4dGFlc28zNDFhcmEwM2RwNX",
			{
			"ZwOGlmdXxqZGwwcGZnMmFwZGNjMGhscD": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(BoroughService),
			(controller, params) => controller.officeCount(
				params["ZwOGlmdXxqZGwwcGZnMmFwZGNjMGhscD"]
			)
		);

		this.expose(
			"hrYXVjYmZtaWRxYXN4ajd3ajlhc2Z3cG",
			{
			"E1b2ZvbWk2bWh3M3IwcX5lMnZ1cmh6ND": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(BoroughService),
			(controller, params) => controller.listOffices(
				params["E1b2ZvbWk2bWh3M3IwcX5lMnZ1cmh6ND"]
			)
		);

		this.expose(
			"ZhY2Jia2JwZnQweWl0cTNoN2hzajJscW",
			{
			"hoY3FwZXBtcnJvcDRsNmdlY2c3N2x6ZD": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(BoroughService),
			(controller, params) => controller.propertyCount(
				params["hoY3FwZXBtcnJvcDRsNmdlY2c3N2x6ZD"]
			)
		);

		this.expose(
			"k4NmZqaWFqbTFxMjVmYXhjNGNrNW41cW",
			{
			"A3eHMyejg2ejQxZX1vM2Z3a2A0bGpjen": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(BoroughService),
			(controller, params) => controller.listProperties(
				params["A3eHMyejg2ejQxZX1vM2Z3a2A0bGpjen"]
			)
		);

		this.expose(
			"Y5d2dmMjM4MHNyNng4bXJya3BjdTZjbm",
			{
			"JyMHZwbWcyNDBiZWE0anE3N21xeXRkNT": { type: "number", isArray: false, isOptional: false },
				"ZpNXF0Zmh4Yn1sYz00bDhkdXRzZHY0ZW": { type: "number", isArray: false, isOptional: false },
				"VydzRiNXZoNjdhb3luM3RjcmQwOXc5az": { type: "number", isArray: false, isOptional: false },
				"1lcWRjbGY3aXB6OXh6cGFlbmc2bzd6eT": { type: "number", isArray: false, isOptional: false }
			},
			inject => inject.construct(ChangeService),
			(controller, params) => controller.getChanges(
				params["JyMHZwbWcyNDBiZWE0anE3N21xeXRkNT"],
				params["ZpNXF0Zmh4Yn1sYz00bDhkdXRzZHY0ZW"],
				params["VydzRiNXZoNjdhb3luM3RjcmQwOXc5az"],
				params["1lcWRjbGY3aXB6OXh6cGFlbmc2bzd6eT"]
			)
		);

		this.expose(
			"JtamdiOHlyZH9lNmlhcz8zZXpiMmd3Ym",
			{},
			inject => inject.construct(CityService),
			(controller, params) => controller.getCities(
				
			)
		);

		this.expose(
			"hpNW0waHBsMDdnNGdkZmVhMHhuaTJlb3",
			{
			"FodnMycHpnOHlsbmVqbzdwa2BsbHl3M3": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(CompanyOfficeService),
			(controller, params) => controller.find(
				params["FodnMycHpnOHlsbmVqbzdwa2BsbHl3M3"]
			)
		);

		this.expose(
			"Y4ZDhseWFuYXZib3g2cjgycjQ4aD91Nz",
			{
			"lpOWp4Z3Rzenc1YWdzejttZGZmcnI5Zz": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(CompanyOfficeService),
			(controller, params) => controller.getOffice(
				params["lpOWp4Z3Rzenc1YWdzejttZGZmcnI5Zz"]
			)
		);

		this.expose(
			"VyOGRxMXZndXV6Mj1vN2lqZ2U2dGllMz",
			{
			"M1dmQ1MWM4dDFqOTVjYTVzd2ZzcXhvbX": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(CompanyOfficeService),
			(controller, params) => controller.getWorkOffer(
				params["M1dmQ1MWM4dDFqOTVjYTVzd2ZzcXhvbX"]
			)
		);

		this.expose(
			"Eydzl2b3hvZWY2OTNzb3g4bmYzMjNsZ3",
			{},
			inject => inject.construct(CompanyOfficeService),
			(controller, params) => controller.getCompanies(
				
			)
		);

		this.expose(
			"NnM21sNXg2b3dxeXtoN2l4bTNubGcxN2",
			{
			"RsdmF1OWVzeXo5MnllMmhmczlocDp1cX": { type: "string", isArray: false, isOptional: false },
				"JiZWBkZnAwZ2ljZHE0YmZmYnlpeW9xcT": { type: "string", isArray: false, isOptional: false },
				"RzdmQ4NT8xem1rbWJueXIxcWR0OX5yc2": { type: "string", isArray: false, isOptional: false },
				"s1bGF2azVqaWBwazhwZmI1Z2E2Z3Jjcz": { type: "string", isArray: false, isOptional: false },
				"oxa3VqZjprbmJtcmlrdjAzNTswYmhmdm": { type: "number", isArray: false, isOptional: false }
			},
			inject => inject.construct(CompanyOfficeService),
			(controller, params) => controller.register(
				params["RsdmF1OWVzeXo5MnllMmhmczlocDp1cX"],
				params["JiZWBkZnAwZ2ljZHE0YmZmYnlpeW9xcT"],
				params["RzdmQ4NT8xem1rbWJueXIxcWR0OX5yc2"],
				params["s1bGF2azVqaWBwazhwZmI1Z2E2Z3Jjcz"],
				params["oxa3VqZjprbmJtcmlrdjAzNTswYmhmdm"]
			)
		);

		this.expose(
			"tqa350NGZlOHptNTZna2lnc2FoazpxaW",
			{
			"ZyNGVpZWlsNWB2eWBjb3VqNHt2aGl4dD": { type: "string", isArray: false, isOptional: false },
				"l3YzB6dWcycDFoeWFseWdha2RhMzptcT": { type: "string", isArray: false, isOptional: false },
				"dodHJhcWgxYzd4eDF4ejNva2d6Mzl3OX": { type: "string", isArray: false, isOptional: false },
				"kxZTQ1eDJuMGM4NWh6ZH1vMzM3NjZpM2": { type: "number", isArray: false, isOptional: false }
			},
			inject => inject.construct(CompanyOfficeService),
			(controller, params) => controller.registerOffice(
				params["ZyNGVpZWlsNWB2eWBjb3VqNHt2aGl4dD"],
				params["l3YzB6dWcycDFoeWFseWdha2RhMzptcT"],
				params["dodHJhcWgxYzd4eDF4ejNva2d6Mzl3OX"],
				params["kxZTQ1eDJuMGM4NWh6ZH1vMzM3NjZpM2"]
			)
		);

		this.expose(
			"Voa2ptcGc1dmRxeDVhYTE5MGJ0ND9kaH",
			{
			"NvYTR4OXlsb2Q3aW51aWoxZDg5ODd0cW": { type: "string", isArray: false, isOptional: false },
				"M3dGE0eWhrMDZrY2N3YWh1N3RlMG5oZD": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(CompanyOfficeService),
			(controller, params) => controller.relocateOfficeToProperty(
				params["NvYTR4OXlsb2Q3aW51aWoxZDg5ODd0cW"],
				params["M3dGE0eWhrMDZrY2N3YWh1N3RlMG5oZD"]
			)
		);

		this.expose(
			"ZocWgzc2BueXhqbGVtZTYyc2E3b3Zwem",
			{},
			inject => inject.construct(EpochService),
			(controller, params) => controller.timeline(
				
			)
		);

		this.expose(
			"NtYmVpcjM3eWZ4OWczaHVsMWVpbmN0cW",
			{},
			inject => inject.construct(EpochService),
			(controller, params) => controller.getEpochs(
				
			)
		);

		this.expose(
			"pkYWNsZmA2MWVzdXhmYXF0ODVscjV0ZW",
			{},
			inject => inject.construct(GameService),
			(controller, params) => controller.getPlayers(
				
			)
		);

		this.expose(
			"FxanB4eTFwbHRmYTFxaGw4dWA5Z2wzYj",
			{},
			inject => inject.construct(GameService),
			(controller, params) => controller.getOnlinePlayers(
				
			)
		);

		this.expose(
			"FiZTdmNWFqODRkbWJsenU3bGVmejQ5cj",
			{},
			inject => inject.construct(GameService),
			(controller, params) => controller.getPlayerPositions(
				
			)
		);

		this.expose(
			"pzazpkdHZiZTFlcHVqYTZhZ2puM2kyZ2",
			{},
			inject => inject.construct(HistoricListingService),
			(controller, params) => controller.getGrades(
				
			)
		);

		this.expose(
			"h5dHl6dTNxOHtnbGZ6YWNsYzdlYWBxNX",
			{},
			inject => inject.construct(HistoricListingService),
			(controller, params) => controller.getModifiers(
				
			)
		);

		this.expose(
			"YzcjNuOWlqM3VzYWJpdT5lN39xYmZzNz",
			{
			"QzZTg0Y3Jza2VxY3E5azlvdzVoaDkyMj": { type: PropertyViewModel, isArray: false, isOptional: false },
				"Y5aHJ4b2UwZ2pkZ3R1N285MDkxZnV2c3": { type: HistoricListingGradeViewModel, isArray: false, isOptional: false }
			},
			inject => inject.construct(HistoricListingService),
			(controller, params) => controller.addListing(
				params["QzZTg0Y3Jza2VxY3E5azlvdzVoaDkyMj"],
				params["Y5aHJ4b2UwZ2pkZ3R1N285MDkxZnV2c3"]
			)
		);

		this.expose(
			"hmc3RueXJneWJ1MnB1Zzd3cmx5aWZsc2",
			{
			"FyMXVia29sNjN3ZG1naT1teHZzdWN0ej": { type: "string", isArray: false, isOptional: false },
				"M2MTNoNWFqbWAybGxrb3M0Z2U0azF4cG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(HistoricListingService),
			(controller, params) => controller.addModifier(
				params["FyMXVia29sNjN3ZG1naT1teHZzdWN0ej"],
				params["M2MTNoNWFqbWAybGxrb3M0Z2U0azF4cG"]
			)
		);

		this.expose(
			"IwaWRoOGpwcTdjb3NxeWpxaWtwZTY3M3",
			{
			"kzaWBqZmJtMjV6bTRjaDNoMWQ2Z2dxZn": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(HistoricListingService),
			(controller, params) => controller.removeModifier(
				params["kzaWBqZmJtMjV6bTRjaDNoMWQ2Z2dxZn"]
			)
		);

		this.expose(
			"FpMHF2ZmRrN215Y2xuMmU0cmgza2hscT",
			{},
			inject => inject.construct(ImpressionService),
			(controller, params) => controller.list(
				
			)
		);

		this.expose(
			"oxeGFxaTJud290OTFmYnZpZ3lqajIwa3",
			{
			"hzeXR4aGQzc3JlcW82OWVnZWZodWE5N2": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(ItemContextService),
			(controller, params) => controller.getContext(
				params["hzeXR4aGQzc3JlcW82OWVnZWZodWE5N2"]
			)
		);

		this.expose(
			"E1cWFsczY0Mzp3MHNnMHloaDdwb29vd3",
			{
			"tsYXRpeGVsYXhzcnJnd3BrenExc3g0Mz": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(ItemContextService),
			(controller, params) => controller.annotateContext(
				params["tsYXRpeGVsYXhzcnJnd3BrenExc3g0Mz"]
			)
		);

		this.expose(
			"ZzNWdiZHV2aWg0ZzY3aDVkaXI3ZWg5MT",
			{
			"QwcWFycm5ibnZuaTE2c3FncDR2MTFsOH": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(ItemContextService),
			(controller, params) => controller.getFragments(
				params["QwcWFycm5ibnZuaTE2c3FncDR2MTFsOH"]
			)
		);

		this.expose(
			"FqNDJjNzZ5NmJlb2Y0cTEzZTAwcDNrbT",
			{
			"ZxbWl0bnh5ZGE3NjFzbGk1ZzpzN3ExeG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(ItemContextService),
			(controller, params) => controller.getBacklinks(
				params["ZxbWl0bnh5ZGE3NjFzbGk1ZzpzN3ExeG"]
			)
		);

		this.expose(
			"FhNmk4YT9mdGlwem83b2U2MW04NWdudW",
			{},
			inject => inject.construct(LawHouseService),
			(controller, params) => controller.getSessions(
				
			)
		);

		this.expose(
			"FjemcwbHIxaTVub2c1aDozOTNmeDduYz",
			{
			"BoeXUxZGZka3ZvMGI1ZX1yZThzdmZ0NX": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LawHouseService),
			(controller, params) => controller.getSession(
				params["BoeXUxZGZka3ZvMGI1ZX1yZThzdmZ0NX"]
			)
		);

		this.expose(
			"NjbGJtbzE1cmRqdmdmaTR4cnhlZXN1Mz",
			{
			"JocWczYmk0MHJtYWNvcHN1ZjJ0bGZoeT": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LegalEntityService),
			(controller, params) => controller.find(
				params["JocWczYmk0MHJtYWNvcHN1ZjJ0bGZoeT"]
			)
		);

		this.expose(
			"Q3dTc1ODxpNGRreWlxemV2Mj5qcHZ4Mm",
			{
			"Z2enBhaH54eDQ5NHxrZGM2ZWpkMWozcD": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LegalEntityService),
			(controller, params) => controller.findById(
				params["Z2enBhaH54eDQ5NHxrZGM2ZWpkMWozcD"]
			)
		);

		this.expose(
			"lvYjBpYWJzd2Joajozd3VkazdhZjBobz",
			{},
			inject => inject.construct(LegalEntityService),
			(controller, params) => controller.listFeatured(
				
			)
		);

		this.expose(
			"htaGJyZ2pqM3hzM2NxMzl4aDJ3c2Nsbz",
			{},
			inject => inject.construct(LifeService),
			(controller, params) => controller.ticker(
				
			)
		);

		this.expose(
			"B6eWMwaDNkZ3NvOWNjdnRmdHx6anJrOD",
			{
			"g5bmNiODV3dmF5N2JmY3JjY2dvZ3ZveD": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LifeService),
			(controller, params) => controller.getResident(
				params["g5bmNiODV3dmF5N2JmY3JjY2dvZ3ZveD"]
			)
		);

		this.expose(
			"FyYXcxZ2hocDg2dmUxeX1vN25jZGU1YT",
			{
			"5pOHt2NGU2ZzJxenFrcDQwZHlsOWQ2bG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LifeService),
			(controller, params) => controller.getEventHistory(
				params["5pOHt2NGU2ZzJxenFrcDQwZHlsOWQ2bG"]
			)
		);

		this.expose(
			"huZ2F0ODhpb2VuajhyZ31oMmFrY2Y0b3",
			{
			"IxaD93ajg4aWx5eWBwc3ZkOHVlejU2Zm": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LifeService),
			(controller, params) => controller.getRelations(
				params["IxaD93ajg4aWx5eWBwc3ZkOHVlejU2Zm"]
			)
		);

		this.expose(
			"FydmgzM3owMHdueDVvZWc1NzI5a25vaH",
			{
			"8yZTo2eTl5eTJsajl2bnNvYWRrbDRkbD": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LifeService),
			(controller, params) => controller.getAssessmentMatches(
				params["8yZTo2eTl5eTJsajl2bnNvYWRrbDRkbD"]
			)
		);

		this.expose(
			"o4YXdsYXdtZTcxeDptc2toMWhicXF2bX",
			{},
			inject => inject.construct(LifeService),
			(controller, params) => controller.getAssessmentParameterMetrics(
				
			)
		);

		this.expose(
			"huMGxqZmMyZD16eHtmaXIxOTo0aTVqeT",
			{
			"J1aTRnbHQ4YmMxdWQwZzUycDlheHMydX": { type: "number", isArray: false, isOptional: false }
			},
			inject => inject.construct(LifeService),
			(controller, params) => controller.listResidents(
				params["J1aTRnbHQ4YmMxdWQwZzUycDlheHMydX"]
			)
		);

		this.expose(
			"c3bHdmNmN1bGNyd28yMXF1b2M1YmdyNX",
			{
			"c2cWYybjR0ZjdramJraXF2d2N0MnZmNX": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LifeService),
			(controller, params) => controller.search(
				params["c2cWYybjR0ZjdramJraXF2d2N0MnZmNX"]
			)
		);

		this.expose(
			"kwd2V1ZzBubGRrbndoc2B5djU4OGNtbj",
			{},
			inject => inject.construct(LifeService),
			(controller, params) => controller.listGivenNameFrequencies(
				
			)
		);

		this.expose(
			"N4YmRoODs3MWk5dmI1NWpiNTc1Z2I4MD",
			{},
			inject => inject.construct(LifeService),
			(controller, params) => controller.listFamilyNameFrequencies(
				
			)
		);

		this.expose(
			"lwaTVkMG9wN2d1ZnRveGo5Ymc4MX95cG",
			{},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getCurrentCycle(
				
			)
		);

		this.expose(
			"o1cDEyZGlvYjlud2FydXx2Z2gydnxiMG",
			{
			"YzZjBybWRsaGJldTRwcGgwZXY3cGhyMX": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getCycle(
				params["YzZjBybWRsaGJldTRwcGgwZXY3cGhyMX"]
			)
		);

		this.expose(
			"NncDV5anJndTRjbnF1MmBja3I0cWV6Mj",
			{
			"VscWIzOXBoaXN0MDN4ejF0NmBybThsYW": { type: "date", isArray: false, isOptional: false }
			},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getCycleNeighbors(
				params["VscWIzOXBoaXN0MDN4ejF0NmBybThsYW"]
			)
		);

		this.expose(
			"lvNX91azNidWk1ZX91cW5tdmdmbjkyaG",
			{},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getCommodities(
				
			)
		);

		this.expose(
			"Q5Y2Y2Y2h3ZGA0YXF0bGR3dXtvZmR4c2",
			{},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getSymbolTicker(
				
			)
		);

		this.expose(
			"FuODs3dnp2cXUzOHtxeXN1MXNxdG8wbm",
			{},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getSheet(
				
			)
		);

		this.expose(
			"J5dG5oY2MzZGVtYnZmaHlobT9hbTlkej",
			{},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getRatings(
				
			)
		);

		this.expose(
			"djbXpua2pjMjZweGdnbHt5NjJjamNsMX",
			{
			"Q0MWBybjh3ZWlzeWFxcms2cDdkcWR3Zn": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getRating(
				params["Q0MWBybjh3ZWlzeWFxcms2cDdkcWR3Zn"]
			)
		);

		this.expose(
			"gzZWZkbmlnMHdrYnc3OD92MGQ5N2lwNn",
			{
			"NrZzYyMjUyM3JrZGpkc2NtdDF6anllZH": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getCommodity(
				params["NrZzYyMjUyM3JrZGpkc2NtdDF6anllZH"]
			)
		);

		this.expose(
			"JrNH5qa2B5M3FnbnI0Zzs3MWIwNDR5Zm",
			{
			"N4a2c2cHZ2eWN4NjF0dXNsaWgwYXVvY2": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getCommodityRatings(
				params["N4a2c2cHZ2eWN4NjF0dXNsaWgwYXVvY2"]
			)
		);

		this.expose(
			"RhYXtoejV3ZWVhbzwzaTdoczl6b3Mxaj",
			{
			"pidzE4ZDFqd2AyaTBtMmNucGhnaTp0ND": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getStock(
				params["pidzE4ZDFqd2AyaTBtMmNucGhnaTp0ND"]
			)
		);

		this.expose(
			"9hMTg1M2d5dDg1NnJ3ZDZ5NjM0dGJhej",
			{
			"Nyd2Q1azNqaX4yZGF4dzlwcXNneHA3bH": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getBids(
				params["Nyd2Q1azNqaX4yZGF4dzlwcXNneHA3bH"]
			)
		);

		this.expose(
			"o4M2BmZmdqaWhrbGZqcjl2M3A1cG5ydW",
			{
			"VrMmRpNjtmNT1ra3Jwd3Fxb2Q2cmVseW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getAsks(
				params["VrMmRpNjtmNT1ra3Jwd3Fxb2Q2cmVseW"]
			)
		);

		this.expose(
			"RjcTU4Nnt1d3Z0Y3k5OTM3MnZ0Y2FlbW",
			{
			"N1cTNoYzd4c2V4MzRqNHNueXRmcXFucG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MarketService),
			(controller, params) => controller.getOpenSeedStock(
				params["N1cTNoYzd4c2V4MzRqNHNueXRmcXFucG"]
			)
		);

		this.expose(
			"JobTc2MmQwODI1YWFhbndodHVlZ2VtMX",
			{},
			inject => inject.construct(MetricService),
			(controller, params) => controller.list(
				
			)
		);

		this.expose(
			"cyMDZnM2cyZnV3ZHdmY29pMzhraGQyMm",
			{},
			inject => inject.construct(MetricService),
			(controller, params) => controller.listBoroughMetrics(
				
			)
		);

		this.expose(
			"V4d2kxM3N6aHtqNHc3YTkydGlmaGBtaj",
			{
			"NvNjYzd3V0MDV4ZWlxaHQ5YndjZHl2cG": { type: "string", isArray: false, isOptional: false },
				"ZoNHI0aD8zbTl2bmAyY3c2ZTU5aWBibj": { type: "date", isArray: false, isOptional: false }
			},
			inject => inject.construct(MetricService),
			(controller, params) => controller.plot(
				params["NvNjYzd3V0MDV4ZWlxaHQ5YndjZHl2cG"],
				params["ZoNHI0aD8zbTl2bmAyY3c2ZTU5aWBibj"]
			)
		);

		this.expose(
			"IxbGhidGxjcnZ5djQzZzRsZ3M4dDNybD",
			{
			"52MjhhM2pvZ21vMm9rcnViYWA3NmA1Mm": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MiliatryService),
			(controller, params) => controller.getUnit(
				params["52MjhhM2pvZ21vMm9rcnViYWA3NmA1Mm"]
			)
		);

		this.expose(
			"5reGQ1NH1qMWlxNzcyZDF0MHh1ZHs0Y2",
			{},
			inject => inject.construct(MiliatryService),
			(controller, params) => controller.getUnits(
				
			)
		);

		this.expose(
			"B6dXczd3FkMj12YT53NmVsMXYzYWE2Z2",
			{
			"Vwdm5kZjRpMTdsdWNpYWZ3MmJxNmB4c2": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MiliatryService),
			(controller, params) => controller.assignFacility(
				params["Vwdm5kZjRpMTdsdWNpYWZ3MmJxNmB4c2"]
			)
		);

		this.expose(
			"Rkb2JpMWJ2NG94cWliMnl1aXk2ZXM1Nz",
			{
			"RnaGZ6Znd1YXE0ZHhrdjdzNWhzcGhlZm": { type: "string", isArray: false, isOptional: false },
				"czNzlzaTZraXJ0dDZ1NWQ2cDlkbHUxan": { type: "string", isArray: false, isOptional: false },
				"w4eWx3bWI1aGE3bWgzMXljMH94czRzMj": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MiliatryService),
			(controller, params) => controller.updateFacility(
				params["RnaGZ6Znd1YXE0ZHhrdjdzNWhzcGhlZm"],
				params["czNzlzaTZraXJ0dDZ1NWQ2cDlkbHUxan"],
				params["w4eWx3bWI1aGE3bWgzMXljMH94czRzMj"]
			)
		);

		this.expose(
			"NmNzhpNjA0NWkxemZ6bWp2ZHowanBzYT",
			{
			"ZvN29ybmdhZTRtMGFrbXJkZW9oeXV6Z3": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(MiliatryService),
			(controller, params) => controller.closeFacility(
				params["ZvN29ybmdhZTRtMGFrbXJkZW9oeXV6Z3"]
			)
		);

		this.expose(
			"JseDtianR6Z3dkZ2RpNnFrcWdjeTFieX",
			{},
			inject => inject.construct(OracleService),
			(controller, params) => controller.nextProposal(
				
			)
		);

		this.expose(
			"c1M3BrenZva2ZjaXBjcGZrYj5uMTZ2bm",
			{
			"JiMXRuNDI4MzI2ZGFpdXN1amZ5eDBwYW": { type: "string", isArray: false, isOptional: false },
				"Zqb3A0bWU0c3c4d3didTY1ZW45dmd6aW": { type: "boolean", isArray: false, isOptional: false }
			},
			inject => inject.construct(OracleService),
			(controller, params) => controller.review(
				params["JiMXRuNDI4MzI2ZGFpdXN1amZ5eDBwYW"],
				params["Zqb3A0bWU0c3c4d3didTY1ZW45dmd6aW"]
			)
		);

		this.expose(
			"F6bzczaH5iZGNqNWtsNDltaGtla245NG",
			{
			"kzOWdxdWF6ZWRjZmB1cWQ1NTg2ank0Yn": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(OracleService),
			(controller, params) => controller.discardArticle(
				params["kzOWdxdWF6ZWRjZmB1cWQ1NTg2ank0Yn"]
			)
		);

		this.expose(
			"M4N2ZjaWNsdWByOHxidTdpOTlib3loOG",
			{
			"N4NzU2OXtwMjhmOWZ6cHgwaXdpbjU1NT": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(OracleService),
			(controller, params) => controller.about(
				params["N4NzU2OXtwMjhmOWZ6cHgwaXdpbjU1NT"]
			)
		);

		this.expose(
			"Q3bXdrZmpqaThtZ2ZvcGkxZ21qN3p1a2",
			{},
			inject => inject.construct(PlanService),
			(controller, params) => controller.list(
				
			)
		);

		this.expose(
			"I3dGZwNmE3NHV5MXg4ZGZmd2dvbmxncj",
			{
			"w5c2gweHR6cWM4NDZ4c3gwNGN1amVpcD": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PlanService),
			(controller, params) => controller.getPlan(
				params["w5c2gweHR6cWM4NDZ4c3gwNGN1amVpcD"]
			)
		);

		this.expose(
			"d4MmlrOHM3c3QwMHR0N3dnZHI5em01aG",
			{
			"NpND85dGFtY3F1NnMxaH5kbHB0N3ZuM2": { type: "string", isArray: false, isOptional: false },
				"dpcTIwdnk3a2Fid3kweHU3dWVjMmR2bH": { type: "string", isArray: false, isOptional: false },
				"dyOTJoeXM4andscmhzMnNoYXN2dmE5Nz": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PlanService),
			(controller, params) => controller.create(
				params["NpND85dGFtY3F1NnMxaH5kbHB0N3ZuM2"],
				params["dpcTIwdnk3a2Fid3kweHU3dWVjMmR2bH"],
				params["dyOTJoeXM4andscmhzMnNoYXN2dmE5Nz"]
			)
		);

		this.expose(
			"Jrajx1bjg5ejQ4dWR2bGlucmAwNXYxc2",
			{
			"42bzJud35ycmFoNTNnZH8yYnNkMHV1dD": { type: "string", isArray: false, isOptional: false },
				"F6aWA4OGI1bDlldng0MXZwdD03a3NucG": { type: "string", isArray: false, isOptional: false },
				"RlYXFxMjkwOWBqczdqbjk3cngzcThsdD": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PlanService),
			(controller, params) => controller.save(
				params["42bzJud35ycmFoNTNnZH8yYnNkMHV1dD"],
				params["F6aWA4OGI1bDlldng0MXZwdD03a3NucG"],
				params["RlYXFxMjkwOWBqczdqbjk3cngzcThsdD"]
			)
		);

		this.expose(
			"Bqb2dpaHVvNDZvNzpvOHUxOTFib25xZ2",
			{
			"9qN2BnenYzcGFlbmI0eHZscndlZ3pjdX": { type: "string", isArray: false, isOptional: false },
				"hhNjQ2ZWZ5ejZ0cHljd2NydnR2bmdhNG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PlanService),
			(controller, params) => controller.setAuthor(
				params["9qN2BnenYzcGFlbmI0eHZscndlZ3pjdX"],
				params["hhNjQ2ZWZ5ejZ0cHljd2NydnR2bmdhNG"]
			)
		);

		this.expose(
			"w5YWlzbGg1cmp1cXd0MGwzaHV0OTF3N3",
			{
			"Z6aGZxMXJxMXxqZmRzM2AzOWZxbjZ6dG": { type: "string", isArray: false, isOptional: false },
				"h1NHhleTFvOWNsYzN2OX5keHFlcjUzY3": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PlanService),
			(controller, params) => controller.addShape(
				params["Z6aGZxMXJxMXxqZmRzM2AzOWZxbjZ6dG"],
				params["h1NHhleTFvOWNsYzN2OX5keHFlcjUzY3"]
			)
		);

		this.expose(
			"Jka3kxbW53NG1uej13OW9iZ3hrM35hNG",
			{
			"FpOXI1dXxrYWhjc3J0cX03MThpbX9kb2": { type: "string", isArray: false, isOptional: false },
				"1scTgxdTZhZTo3MWkyYWFqZT5meDtodW": { type: "string", isArray: false, isOptional: false },
				"Jsd2RrcHJxZTQwOWhrZGN1bmNubTQ5c3": { type: "string", isArray: false, isOptional: false },
				"lqdWh1YnRkbTt5NzVwMWlvcHFvNGJyY2": { type: "string", isArray: false, isOptional: false },
				"FmNDJxa3N0M2JxYWloenlpbmdmZ2k3OD": { type: "boolean", isArray: false, isOptional: false }
			},
			inject => inject.construct(PlanService),
			(controller, params) => controller.saveShape(
				params["FpOXI1dXxrYWhjc3J0cX03MThpbX9kb2"],
				params["1scTgxdTZhZTo3MWkyYWFqZT5meDtodW"],
				params["Jsd2RrcHJxZTQwOWhrZGN1bmNubTQ5c3"],
				params["lqdWh1YnRkbTt5NzVwMWlvcHFvNGJyY2"],
				params["FmNDJxa3N0M2JxYWloenlpbmdmZ2k3OD"]
			)
		);

		this.expose(
			"J0YWB2bWxvYWM0dmNrb2lzd3l5eHc0OX",
			{
			"x2bzozdmBnaTZ5ND8wcn1vbnVidn9ob3": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PlanService),
			(controller, params) => controller.archiveShape(
				params["x2bzozdmBnaTZ5ND8wcn1vbnVidn9ob3"]
			)
		);

		this.expose(
			"p0NzVieGxuN28zOGFkentucjs1Z3g1en",
			{
			"hrcXEydXZ4dzs4ZjkxMDZiZDlwYnRjZn": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PlanService),
			(controller, params) => controller.unarchiveShape(
				params["hrcXEydXZ4dzs4ZjkxMDZiZDlwYnRjZn"]
			)
		);

		this.expose(
			"B6a35iOTdxZHd0cDkxcHN4ajI5b2QzNH",
			{},
			inject => inject.construct(PropertyService),
			(controller, params) => controller.reviewNext(
				
			)
		);

		this.expose(
			"55OHRoMmdoY2Q3c2Rzb3JvZGF3NWRkMG",
			{
			"9ndGVpMzF2eXQ3OWNlOGtpeHRiMml1N3": { type: "string", isArray: false, isOptional: false },
				"l5Z3JiZ2J2MTN2dDdxMnEzZ2F5c3BjZm": { type: "number", isArray: false, isOptional: false }
			},
			inject => inject.construct(PropertyService),
			(controller, params) => controller.createDwellings(
				params["9ndGVpMzF2eXQ3OWNlOGtpeHRiMml1N3"],
				params["l5Z3JiZ2J2MTN2dDdxMnEzZ2F5c3BjZm"]
			)
		);

		this.expose(
			"Y2YWVmY2lsZDZ5amIxMGRubHl5bT5rcD",
			{
			"YyZXJidGMzOGBieWEwMTJweDVnaGc1bD": { type: "string", isArray: false, isOptional: false },
				"NxNDIwaWU4aXRya3V0aXJxdXVkbGkzNW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PropertyService),
			(controller, params) => controller.createBuilding(
				params["YyZXJidGMzOGBieWEwMTJweDVnaGc1bD"],
				params["NxNDIwaWU4aXRya3V0aXJxdXVkbGkzNW"]
			)
		);

		this.expose(
			"I1Y2VpcmdnOGUwcWFuOTc2bWQ1NHhud3",
			{
			"x4Zml2emh6bmZ4dzVyMD85a3VybDNhZT": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PropertyService),
			(controller, params) => controller.findTouchingBoroughs(
				params["x4Zml2emh6bmZ4dzVyMD85a3VybDNhZT"]
			)
		);

		this.expose(
			"hzbzE0dDd1MmRhZnw1Z3c0dWFwa2Yzcj",
			{
			"xxNnpkOXJiZ2dkNjJjdGBpdzgxcDtrY2": { type: "string", isArray: false, isOptional: false },
				"ZybDVoNDkydzlyY3p6b2Vydn91MWVpY3": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PropertyService),
			(controller, params) => controller.assignSoleOwner(
				params["xxNnpkOXJiZ2dkNjJjdGBpdzgxcDtrY2"],
				params["ZybDVoNDkydzlyY3p6b2Vydn91MWVpY3"]
			)
		);

		this.expose(
			"k5NWY1dmQ4cGVvb2UyOWRrOGpvNDFvdj",
			{
			"EwMmpvdnhlZ35xd3BpczhydWFsc2JzeD": { type: "string", isArray: false, isOptional: false },
				"QycjQ2N3M1MX54bW1iYmFoaG53aTQ5bn": { type: "number", isArray: false, isOptional: false },
				"p5NWZtNHJqMTd2OGIybWllZX9xeD8wem": { type: "number", isArray: false, isOptional: false }
			},
			inject => inject.construct(PropertyService),
			(controller, params) => controller.assignValuation(
				params["EwMmpvdnhlZ35xd3BpczhydWFsc2JzeD"],
				params["QycjQ2N3M1MX54bW1iYmFoaG53aTQ5bn"],
				params["p5NWZtNHJqMTd2OGIybWllZX9xeD8wem"]
			)
		);

		this.expose(
			"JzbzZkYm5pcmNheXl3aTJrYXR1ZnMwbn",
			{
			"Q0amZyeDdwbzlqZ3I5ZmtmbnVxZGM1dG": { type: BuildingSummaryModel, isArray: false, isOptional: false }
			},
			inject => inject.construct(PropertyService),
			(controller, params) => controller.saveBuilding(
				params["Q0amZyeDdwbzlqZ3I5ZmtmbnVxZGM1dG"]
			)
		);

		this.expose(
			"N0c3d6cDB3eGN3aXQ0bHlybntjMH9za2",
			{
			"9zNmQxaHQ3M3F0MTAwamRvcnlzZjduZW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PropertyService),
			(controller, params) => controller.archiveBuilding(
				params["9zNmQxaHQ3M3F0MTAwamRvcnlzZjduZW"]
			)
		);

		this.expose(
			"BtamlqZDJobHc3OXluMmd0bWZ2Y3FhYm",
			{
			"dwbmRjbWR1bGE2NjFndzJ1enw0b2VyMX": { type: "string", isArray: false, isOptional: false },
				"I4NmJpenJib2hzcWhoOXgxMX53bHlvdD": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PropertyService),
			(controller, params) => controller.editPlotBoundary(
				params["dwbmRjbWR1bGE2NjFndzJ1enw0b2VyMX"],
				params["I4NmJpenJib2hzcWhoOXgxMX53bHlvdD"]
			)
		);

		this.expose(
			"VrbWI2azp6ZTJlOWMxZGcwd3NleWE0cW",
			{
			"ZrbnJjemY1Z2B5cmNiNWQ0YT1pZDJten": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PropertyService),
			(controller, params) => controller.getDwelling(
				params["ZrbnJjemY1Z2B5cmNiNWQ0YT1pZDJten"]
			)
		);

		this.expose(
			"5kdXd2aXMwejlxOTB4NGVwYXJrcnE5OW",
			{
			"NycXF2aTJvZHdrZzZsM3llb2p3aXlzZG": { type: "string", isArray: false, isOptional: false },
				"VrM2ZvMmJ5YmR5ZWZ1aHNrbDJ0Yno5ND": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PropertyService),
			(controller, params) => controller.relocateTenancyToProperty(
				params["NycXF2aTJvZHdrZzZsM3llb2p3aXlzZG"],
				params["VrM2ZvMmJ5YmR5ZWZ1aHNrbDJ0Yno5ND"]
			)
		);

		this.expose(
			"o5YmBrbGJrbmJja2xxZWFtcm82ZGNmZT",
			{
			"cyemljNGM2MGRhNGRyeHB3Z2JqaHl6dD": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PropertyService),
			(controller, params) => controller.relocateAllTenancies(
				params["cyemljNGM2MGRhNGRyeHB3Z2JqaHl6dD"]
			)
		);

		this.expose(
			"h6NmRpZnF3eHBhemx2am50a3Ftd2ZrZH",
			{
			"Y0amFoNTk2dWxiZHB2NWV6azF6NTZ6NX": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.getPublication(
				params["Y0amFoNTk2dWxiZHB2NWV6azF6NTZ6NX"]
			)
		);

		this.expose(
			"hmYjhhbnQwaTx0Mm1hZXRleD5hYmR3M3",
			{},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.listPublications(
				
			)
		);

		this.expose(
			"drMjJ0Nm40YWV2b3F6dzt4ZXdremBvMm",
			{
			"JhZ3kwamJnYWVyYWB6ZWYxbGRoZXB1a3": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.getArticle(
				params["JhZ3kwamJnYWVyYWB6ZWYxbGRoZXB1a3"]
			)
		);

		this.expose(
			"N5ZjNjamYyZTBodXNqbmlpemR1dTcwbj",
			{
			"IxdjlzOHlheGNtZmN1cGE0ZnV2YTZsM2": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.getArticleContent(
				params["IxdjlzOHlheGNtZmN1cGE0ZnV2YTZsM2"]
			)
		);

		this.expose(
			"FsZGx5dTMzY20wcTh3ajh5YmRueHJ6NH",
			{},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.getNewsticker(
				
			)
		);

		this.expose(
			"NoMX80NmgxNTFyZTB4dzB3eDBzZHFtd3",
			{
			"dzdXMydWI2ZmE4a3Vya2Q4NTpjeWc1bz": { type: "number", isArray: false, isOptional: false },
				"FzenJlNHNwNmh4c2ZhaHtmejswaDVqaj": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.listNewestArticles(
				params["dzdXMydWI2ZmE4a3Vya2Q4NTpjeWc1bz"],
				params["FzenJlNHNwNmh4c2ZhaHtmejswaDVqaj"]
			)
		);

		this.expose(
			"9naWs5bzEzaWUxNmR2MTU1cj1vbWljaD",
			{
			"BsdT10cmlhMDtwangxNHF2cTZ0aTMyd2": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.createArticle(
				params["BsdT10cmlhMDtwangxNHF2cTZ0aTMyd2"]
			)
		);

		this.expose(
			"JraWlqZDJhbmd1YnU5d3wzMHVuYj9ydX",
			{
			"YycTYxbmI3Yn55dzdid39lYTAyY3d2am": { type: "string", isArray: false, isOptional: false },
				"doMHx0emR6cHR4aDw0eXl6NWthaHp4aG": { type: "string", isArray: false, isOptional: false },
				"FpbWFvNmZlMj5mNHdhbGE3dm12MWdzNn": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.saveArticle(
				params["YycTYxbmI3Yn55dzdid39lYTAyY3d2am"],
				params["doMHx0emR6cHR4aDw0eXl6NWthaHp4aG"],
				params["FpbWFvNmZlMj5mNHdhbGE3dm12MWdzNn"]
			)
		);

		this.expose(
			"cxa2RvMHp1aGg3ZDJiaGp1YmZqZjY1eH",
			{
			"t4eGZoNHJuZzV0NXV0b2FuN3U3Ymk2NG": { type: "string", isArray: false, isOptional: false },
				"FnNWR0eXFuYTQ4OWl4N3NsdjoyYzdkMn": { type: "buffer", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.uploadImage(
				params["t4eGZoNHJuZzV0NXV0b2FuN3U3Ymk2NG"],
				params["FnNWR0eXFuYTQ4OWl4N3NsdjoyYzdkMn"]
			)
		);

		this.expose(
			"R6Mng4aGRzc3kxNGVyMmQxcGRtMGc3bm",
			{
			"RrOHZhY2x5OGczenZic3hrcG93dGNiMz": { type: "string", isArray: false, isOptional: false },
				"NhMW1ibDQ1M21iZ3Z3c3t3OWdsb2xvaW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.captionImage(
				params["RrOHZhY2x5OGczenZic3hrcG93dGNiMz"],
				params["NhMW1ibDQ1M21iZ3Z3c3t3OWdsb2xvaW"]
			)
		);

		this.expose(
			"p0MHJzNGV4bTh3MG1nMWJ6bD00bHBmY2",
			{
			"duZnhpOWVwandzY3pxaXVxem9nc2VwcT": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.removeImage(
				params["duZnhpOWVwandzY3pxaXVxem9nc2VwcT"]
			)
		);

		this.expose(
			"V6M2k2b2I2cD1maWM0NHV0eD45eDBxbm",
			{
			"loc2IzMGQxdzliYzhrZ3NwYjlrNHp4Ym": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.publish(
				params["loc2IzMGQxdzliYzhrZ3NwYjlrNHp4Ym"]
			)
		);

		this.expose(
			"k2MzFqN3xtcW1tODV5YzB1bDRiYjVwcG",
			{
			"NkbT5zcT5raT11MzlhMmF1NmQyZ2hpNz": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.createDraft(
				params["NkbT5zcT5raT11MzlhMmF1NmQyZ2hpNz"]
			)
		);

		this.expose(
			"xwdHdjbjQ5b3I1bGpoOWMxMnhqazZtcG",
			{
			"A2ZnZmcDFuZmZodHRzNDhqZzI3bzVpNj": { type: "string", isArray: false, isOptional: false },
				"E3MWczcmRxNGR0Zzp1amliMTRieTlhNm": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.saveDraft(
				params["A2ZnZmcDFuZmZodHRzNDhqZzI3bzVpNj"],
				params["E3MWczcmRxNGR0Zzp1amliMTRieTlhNm"]
			)
		);

		this.expose(
			"lvemgyNDIwaGQ4eWgwMGNqN2ZrcmJ6dX",
			{
			"1zZDR5eWljM29mN2ZvcmwwaWNuNmt5Y2": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.interpretDraft(
				params["1zZDR5eWljM29mN2ZvcmwwaWNuNmt5Y2"]
			)
		);

		this.expose(
			"Z4d3R5b2k1czppMWllZjN6ZzZ1bmluNj",
			{
			"dxNjV3Yzd4NmFjYntpYml6OWNqeHV5cG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.getDraftReview(
				params["dxNjV3Yzd4NmFjYntpYml6OWNqeHV5cG"]
			)
		);

		this.expose(
			"dpcnNvNGN6MW42cWlnODNoNmU3eXpiam",
			{
			"VtZm1remV0NG5kNGl1Y3B2c3U0dDl2dD": { type: "string", isArray: false, isOptional: false },
				"MwbXQzcj1pMH82ajhjN3NrazBhZGZvdm": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.selectAnswer(
				params["VtZm1remV0NG5kNGl1Y3B2c3U0dDl2dD"],
				params["MwbXQzcj1pMH82ajhjN3NrazBhZGZvdm"]
			)
		);

		this.expose(
			"Zra2cxbDNuZGJicmpyYWljeWxhMzAwdj",
			{
			"g4cXFsajR1cnZ0NDljdWcybXQxYzcwbH": { type: "string", isArray: false, isOptional: false },
				"90MHxkZzFnNzRieHpqNzkxMWQ2bW44dD": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.editAnswer(
				params["g4cXFsajR1cnZ0NDljdWcybXQxYzcwbH"],
				params["90MHxkZzFnNzRieHpqNzkxMWQ2bW44dD"]
			)
		);

		this.expose(
			"5icGBiNmNiNW9pZXJubWQyZHFoOGMyaT",
			{},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.hasPendingDrafts(
				
			)
		);

		this.expose(
			"F2cX52Y2U0cG52djRmanFxMWNjODFlan",
			{},
			inject => inject.construct(PublicationService),
			(controller, params) => controller.listPendingDrafts(
				
			)
		);

		this.expose(
			"k4NXU5azV0bnB6NDVyeGl4ZWUybXM3MH",
			{
			"g1aGFnaGE4aGhta2RicnJxdzdqOT1sN2": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(ChatService),
			(controller, params) => controller.start(
				params["g1aGFnaGE4aGhta2RicnJxdzdqOT1sN2"]
			)
		);

		this.expose(
			"g4c2I5ZjkxcWE1bGE2cjB5aWYyM2oyaG",
			{
			"Rkd3VxNGFuaWMyN3RvdzJjaGlrZWRjbG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(ChatService),
			(controller, params) => controller.read(
				params["Rkd3VxNGFuaWMyN3RvdzJjaGlrZWRjbG"]
			)
		);

		this.expose(
			"F5ZTIxMn00a2h0MWhuZXVlZGBvMWhieX",
			{
			"prbXM3dnU2aTAyNDYxdWs5aWdtbnRsZn": { type: "string", isArray: false, isOptional: false },
				"J2ZXFweXFuNGd1cmQ1enFsaG14NTA5c3": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(ChatService),
			(controller, params) => controller.send(
				params["prbXM3dnU2aTAyNDYxdWs5aWdtbnRsZn"],
				params["J2ZXFweXFuNGd1cmQ1enFsaG14NTA5c3"]
			)
		);

		this.expose(
			"lrZHJ0cXU2M3Z3dXdtMDxxZTQ4MzlocW",
			{},
			inject => inject.construct(SchedulerService),
			(controller, params) => controller.getQueue(
				
			)
		);

		this.expose(
			"c3cH9kanZiMXczc2NwazA3dXF5bmZveW",
			{
			"10N2Q0ZDh2YjhnZHRlZmE4am1wZn50Zm": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(SquareService),
			(controller, params) => controller.getSquare(
				params["10N2Q0ZDh2YjhnZHRlZmE4am1wZn50Zm"]
			)
		);

		this.expose(
			"RhNz82MWYwY2VtYmU0NXFrcXlqMHtsMm",
			{
			"B3amZvdDExdmZzc2FxOGYzb2NmdWQzcH": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(SquareService),
			(controller, params) => controller.getFillHistory(
				params["B3amZvdDExdmZzc2FxOGYzb2NmdWQzcH"]
			)
		);

		this.expose(
			"g0eWd3YTJtMDFnam1lank0NWZ2YXU1MG",
			{
			"YyemZ0b2AycTlraDFkbzRzbzU3d3VyZD": { type: "string", isArray: false, isOptional: false },
				"NqeTlhYXhod2NoaWdzZmFzcXg5YzpveW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(SquareService),
			(controller, params) => controller.createSquare(
				params["YyemZ0b2AycTlraDFkbzRzbzU3d3VyZD"],
				params["NqeTlhYXhod2NoaWdzZmFzcXg5YzpveW"]
			)
		);

		this.expose(
			"lxYjU5N2hlMXRwMmZhYntiNT5scXkzdG",
			{
			"lkd3R6cHBkOTJhd2o0M2NwbzhiOWVyMW": { type: "string", isArray: false, isOptional: false },
				"cxeXVvYnI0bXY4dDJlMjtsMn52bzlhZT": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(SquareService),
			(controller, params) => controller.rename(
				params["lkd3R6cHBkOTJhd2o0M2NwbzhiOWVyMW"],
				params["cxeXVvYnI0bXY4dDJlMjtsMn52bzlhZT"]
			)
		);

		this.expose(
			"Rqbnp3NnlpejF0aWdpZGJtcjNrbDM5NT",
			{
			"kzbTBkM2psZGliaTBwNDpwZnw1NXFiZX": { type: "string", isArray: false, isOptional: false },
				"F4bmRsbzhpNWYzcGF4YmhzdnRvYnNqNG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(SquareService),
			(controller, params) => controller.editBoundary(
				params["kzbTBkM2psZGliaTBwNDpwZnw1NXFiZX"],
				params["F4bmRsbzhpNWYzcGF4YmhzdnRvYnNqNG"]
			)
		);

		this.expose(
			"Rjc2h0Nm9mOWhiank1czE2cm1jeDljZG",
			{
			"RuMGl3MTE2OWRtN2MzZnM5MnQzMHQxMH": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(SquareService),
			(controller, params) => controller.archive(
				params["RuMGl3MTE2OWRtN2MzZnM5MnQzMHQxMH"]
			)
		);

		this.expose(
			"Z0Zzg2ZmYzaHl1YWVuOHdlczRtMj9rdm",
			{
			"dkY3R1cnN0eDFybWVyaWg3cXxnMWJscG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(StreetService),
			(controller, params) => controller.getStreet(
				params["dkY3R1cnN0eDFybWVyaWg3cXxnMWJscG"]
			)
		);

		this.expose(
			"N4Y3owY2N1eDd5eDpveDMyMXB2NmY2ZW",
			{
			"s5NHVwN3I0ZHNzZ2U3ZWM3Z3w5b3M5b2": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(StreetService),
			(controller, params) => controller.getFillHistory(
				params["s5NHVwN3I0ZHNzZ2U3ZWM3Z3w5b3M5b2"]
			)
		);

		this.expose(
			"JzamMxc2JrZjlvMjttaWF1aXVybXRiZD",
			{
			"Ztejp0b2lkNGRxM21rczN3d2YwbTF1NW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(StreetService),
			(controller, params) => controller.getPeerPlots(
				params["Ztejp0b2lkNGRxM21rczN3d2YwbTF1NW"]
			)
		);

		this.expose(
			"RqZ3hwc3I2a3Bhem9qZ35wYzdrcmdyYX",
			{
			"Ribj40ZmZsMm1xdm10ZTdtMXR3MzZlb2": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(StreetService),
			(controller, params) => controller.createStreet(
				params["Ribj40ZmZsMm1xdm10ZTdtMXR3MzZlb2"]
			)
		);

		this.expose(
			"FycnI1bWhvOHF1bmA4eD9oZWZ4eXZzYW",
			{
			"RhNGJhMnZvOG51Y2FtcnBrMWlqcWg0bz": { type: "string", isArray: false, isOptional: false },
				"tqNmhkZmY2ajFrYWY1NWA5bGBjd2NzcD": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(StreetService),
			(controller, params) => controller.rename(
				params["RhNGJhMnZvOG51Y2FtcnBrMWlqcWg0bz"],
				params["tqNmhkZmY2ajFrYWY1NWA5bGBjd2NzcD"]
			)
		);

		this.expose(
			"JicXZkOXJkMjU4dzFhN3NkNWpndXNocG",
			{
			"JzeHs0bDh0NG54cGRodm04cWN6MXViam": { type: "string", isArray: false, isOptional: false },
				"w5OXc3ZGhoeWZpdDF2NjN3NGl2dzR3OG": { type: "number", isArray: false, isOptional: false }
			},
			inject => inject.construct(StreetService),
			(controller, params) => controller.setWidth(
				params["JzeHs0bDh0NG54cGRodm04cWN6MXViam"],
				params["w5OXc3ZGhoeWZpdDF2NjN3NGl2dzR3OG"]
			)
		);

		this.expose(
			"JuODM4Znd0cjhmdT4xdnpzcnBqeDcxMm",
			{
			"JpbDFwdmVjZmF4MHgyMmcwbXBoZ2J3NH": { type: "string", isArray: false, isOptional: false },
				"NsN302NXZ4dzJiNWd4M2EwdWNiaTd5a2": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(StreetService),
			(controller, params) => controller.editRoute(
				params["JpbDFwdmVjZmF4MHgyMmcwbXBoZ2J3NH"],
				params["NsN302NXZ4dzJiNWd4M2EwdWNiaTd5a2"]
			)
		);

		this.expose(
			"VlbjRmY2JldGYydjdna2o0NXVzZT9jZH",
			{
			"5jM250bjp0Z3Y0b2YzZH41aGR6bGtka3": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(StreetService),
			(controller, params) => controller.archive(
				params["5jM250bjp0Z3Y0b2YzZH41aGR6bGtka3"]
			)
		);

		this.expose(
			"loMWA3dmBqbG1hNTE2MjR2ajZvNzUxM2",
			{
			"hpOGF4ZDZiY2lhOTo3eGowM2V1dGhvbG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(TradeService),
			(controller, params) => controller.getValuation(
				params["hpOGF4ZDZiY2lhOTo3eGowM2V1dGhvbG"]
			)
		);

		this.expose(
			"EwbDZndWloZHl2bmIzZGIwcmNpbGRzNn",
			{
			"d1ejZldmVzNnV2ejQzYnBnaWlkOW9ubn": { type: "string", isArray: false, isOptional: false },
				"NneWRjbzNpbnY5azhka382ZDgwdjd0dT": { type: "number", isArray: false, isOptional: false }
			},
			inject => inject.construct(TradeService),
			(controller, params) => controller.overwriteValuation(
				params["d1ejZldmVzNnV2ejQzYnBnaWlkOW9ubn"],
				params["NneWRjbzNpbnY5azhka382ZDgwdjd0dT"]
			)
		);

		this.expose(
			"k0bXJoZmdpOHdpYTc4ZWUwZTozMTNhcW",
			{
			"l6NWV2Y2FrNzo0bmI2bTduNmBic3E3aX": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(TradeService),
			(controller, params) => controller.compileAssets(
				params["l6NWV2Y2FrNzo0bmI2bTduNmBic3E3aX"]
			)
		);

		this.expose(
			"ZjcnJibH5xZzpjMD5tYWFxbjJzdWk5Zj",
			{
			"1vbXJxM3FsajRzOHE4Y3h3azc3dXM0Ym": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(TrainService),
			(controller, params) => controller.getRoute(
				params["1vbXJxM3FsajRzOHE4Y3h3azc3dXM0Ym"]
			)
		);

		this.expose(
			"hsZXxsa2h0eG50MnVjazg1eHMyY3NiNW",
			{},
			inject => inject.construct(TrainService),
			(controller, params) => controller.getRoutes(
				
			)
		);

		this.expose(
			"U2anMzaDB2dndnNjM0Zjg1cX84c2tjYn",
			{
			"k4dXhnbnd3aGRhNnRsZmlwZGlvMTU5cm": { type: TrainRouteViewModel, isArray: false, isOptional: false }
			},
			inject => inject.construct(TrainService),
			(controller, params) => controller.saveRoute(
				params["k4dXhnbnd3aGRhNnRsZmlwZGlvMTU5cm"]
			)
		);

		this.expose(
			"FpZHU4NWUwbTJlNGkzdGNtdjhwd2l3Zj",
			{
			"RqY3M1b2NsbGdyZnZhZ2pibGl6NGRkeW": { type: "string", isArray: false, isOptional: false },
				"BnN2twZGo5ZmBmZTJpcGFwYmc3bTZ5MX": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(TrainService),
			(controller, params) => controller.saveRoutePath(
				params["RqY3M1b2NsbGdyZnZhZ2pibGl6NGRkeW"],
				params["BnN2twZGo5ZmBmZTJpcGFwYmc3bTZ5MX"]
			)
		);

		this.expose(
			"lmNThhdDtzaHxwb3FnM3poMWJkMXRlbW",
			{
			"IxZHhlem0yOWYwOWV2MnZrYm85YmRhcX": { type: "string", isArray: false, isOptional: false },
				"E0cWN0cHRhczh1YXVycmc1MjJycXRtb2": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(TrainService),
			(controller, params) => controller.setOperator(
				params["IxZHhlem0yOWYwOWV2MnZrYm85YmRhcX"],
				params["E0cWN0cHRhczh1YXVycmc1MjJycXRtb2"]
			)
		);

		this.expose(
			"l3Y2JsdHpocTpya3xpaDVkdDN4ZnczbT",
			{
			"EwanloangzanlyZWg1YTNwdzJjcWg3eT": { type: "string", isArray: false, isOptional: false },
				"hnMXdzZWg0NXJqdjlkaDY0cnl3d3R2NH": { type: "string", isArray: false, isOptional: false },
				"54ZWt0OTE1a2lmaW1ya3VsMWBmbTY1eW": { type: "string", isArray: false, isOptional: false },
				"ZvZnNiaWdpZmNtejpsODg0dmkwa3VkdT": { type: "string", isArray: false, isOptional: false },
				"J5c2Fob3Z0eGRxZGZmc3M4aWQ4ZGJmc2": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(TrainService),
			(controller, params) => controller.register(
				params["EwanloangzanlyZWg1YTNwdzJjcWg3eT"],
				params["hnMXdzZWg0NXJqdjlkaDY0cnl3d3R2NH"],
				params["54ZWt0OTE1a2lmaW1ya3VsMWBmbTY1eW"],
				params["ZvZnNiaWdpZmNtejpsODg0dmkwa3VkdT"],
				params["J5c2Fob3Z0eGRxZGZmc3M4aWQ4ZGJmc2"]
			)
		);

		this.expose(
			"FrcWg1YmdrMWZkaWZsMDI4YntmcHJwbX",
			{
			"U1YWt6MjY0aW02aGhjbW9scX4wYXkxbW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(TrainService),
			(controller, params) => controller.registerStation(
				params["U1YWt6MjY0aW02aGhjbW9scX4wYXkxbW"]
			)
		);

		this.expose(
			"Q4ejpmY2hkeXA1bnlodHNjaTd2eX03a2",
			{
			"A4MXx3Z3podXVycjRqdmhuZWF1cDhpem": { type: "string", isArray: false, isOptional: false },
				"QzOTEzaGlsdTMyZ2JnZDIydnR5NjU5Y3": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(TrainService),
			(controller, params) => controller.addStop(
				params["A4MXx3Z3podXVycjRqdmhuZWF1cDhpem"],
				params["QzOTEzaGlsdTMyZ2JnZDIydnR5NjU5Y3"]
			)
		);

		this.expose(
			"BicGs0M39ub2JqNDFndTN0cWl6ZmRxZ2",
			{
			"VvMmZ4N3F6Y253dmRuMTJxMWA2cGV0cn": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(TrainService),
			(controller, params) => controller.removeStop(
				params["VvMmZ4N3F6Y253dmRuMTJxMWA2cGV0cn"]
			)
		);

		this.expose(
			"N2YnloZWZwdGJ3M2pjZ3JidnM2eDE1d2",
			{},
			inject => inject.construct(TrainService),
			(controller, params) => controller.getStations(
				
			)
		);

		this.expose(
			"FiMWtnMjUwemVzeXJidGR1YW00cHQ3MG",
			{},
			inject => inject.construct(TrainService),
			(controller, params) => controller.getClasses(
				
			)
		);

		this.expose(
			"ZzZ3E2aGF5MWUyMnhweGVicmIzZngyMm",
			{
			"11emJvM2Frbmx5en5oMjM3ZHJ6MDYzaG": { type: "string", isArray: false, isOptional: false },
				"tneGluemR2bXU2OTxsZz8zeWRoeHVxZm": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(TrainService),
			(controller, params) => controller.setClass(
				params["11emJvM2Frbmx5en5oMjM3ZHJ6MDYzaG"],
				params["tneGluemR2bXU2OTxsZz8zeWRoeHVxZm"]
			)
		);

		this.expose(
			"hncHB4N3FsZX1xa2I2bHF6amRycz1yOX",
			{},
			inject => inject.construct(TrainService),
			(controller, params) => controller.getTrafficSamples(
				
			)
		);

		this.expose(
			"I0OWJncGF1dj1jbTozOXVkMjFxcmFua2",
			{
			"NvNTIza3xkcng5NmJtYjEyNDdyeXY4YW": { type: "string", isArray: false, isOptional: false },
				"poejUyZzFjZzZzazt0ZTp3MWR2cGw4a2": { type: "string", isArray: false, isOptional: false },
				"ZucHVmaT11a3Y5Y3djZ2k5bWtiMTlsOG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(VoteService),
			(controller, params) => controller.propse(
				params["NvNTIza3xkcng5NmJtYjEyNDdyeXY4YW"],
				params["poejUyZzFjZzZzazt0ZTp3MWR2cGw4a2"],
				params["ZucHVmaT11a3Y5Y3djZ2k5bWtiMTlsOG"]
			)
		);

		this.expose(
			"JqcXhvb2FydTNjeHE2ZWZhdWVrZjhiMm",
			{},
			inject => inject.construct(VoteService),
			(controller, params) => controller.getScopes(
				
			)
		);

		this.expose(
			"pvbjJ4Ym91ZG00M3VrbWJqNGZnam5pdT",
			{},
			inject => inject.construct(VoteService),
			(controller, params) => controller.getBills(
				
			)
		);

		this.expose(
			"lvYzVhcjphcH5zdWR4dTd0ZWgyMmBtem",
			{
			"Fib2NuZnZkNmZtYWFrNXQ0c3YycWRvZm": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(VoteService),
			(controller, params) => controller.getBill(
				params["Fib2NuZnZkNmZtYWFrNXQ0c3YycWRvZm"]
			)
		);

		this.expose(
			"Eyc2NzMHxxY2IyaGR6YTE4bmM5Mmwwcj",
			{
			"hycXx5eXl3dTJ4dH0xYjVvemlqYjZtOH": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(VoteService),
			(controller, params) => controller.getTicker(
				params["hycXx5eXl3dTJ4dH0xYjVvemlqYjZtOH"]
			)
		);

		this.expose(
			"VqbGQ2eTNiNWVxOHdhZXBwNHczZGUzcW",
			{
			"5uYnR5djpvMWNnYTFjNDJ3d2JxNjc1Z3": { type: "string", isArray: false, isOptional: false },
				"E3eXV1aXhyaXd5Zz16Z2s2azJuMWkyc2": { type: "boolean", isArray: false, isOptional: false }
			},
			inject => inject.construct(VoteService),
			(controller, params) => controller.getImpression(
				params["5uYnR5djpvMWNnYTFjNDJ3d2JxNjc1Z3"],
				params["E3eXV1aXhyaXd5Zz16Z2s2azJuMWkyc2"]
			)
		);

		this.expose(
			"ZnMX5maWdxbWJyMnx5NnM0M2FoczdmYm",
			{},
			inject => inject.construct(VoteService),
			(controller, params) => controller.getOpenHonestium(
				
			)
		);

		this.expose(
			"dzZz52YnI1Mn5nZjFscHl0Z2dqbDhhYX",
			{
			"NpY3hlNzVnbjk0MW0wM3M4ZjVlaTluNn": { type: "string", isArray: false, isOptional: false },
				"JkbjNpOTRqbmN6dH82NTdiZW5qbXc3cX": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(VoteService),
			(controller, params) => controller.saveHonestium(
				params["NpY3hlNzVnbjk0MW0wM3M4ZjVlaTluNn"],
				params["JkbjNpOTRqbmN6dH82NTdiZW5qbXc3cX"]
			)
		);

		this.expose(
			"k0djR0dHRmbTN4ZzkxaWg5bzdjeXJqMT",
			{
			"JsMjxrNWRqNGZ4ZXViaGFxaWZwOWhncG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(VoteService),
			(controller, params) => controller.submitHonestium(
				params["JsMjxrNWRqNGZ4ZXViaGFxaWZwOWhncG"]
			)
		);

		this.expose(
			"l3bm02aGUwcmZidXk1bTc2NDBjODZxcn",
			{
			"F2enx1eWdqMGZqZGQ1eTdjbjRreGRldz": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(WaterBodyService),
			(controller, params) => controller.getWaterBody(
				params["F2enx1eWdqMGZqZGQ1eTdjbjRreGRldz"]
			)
		);

		this.expose(
			"xjYmFidWV3dzlwNnB6b3QwcXZibzFlbX",
			{
			"dodGRzd2F6aDJ3c3xzamFpaDs2ZGQ0bX": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(WaterBodyService),
			(controller, params) => controller.getFillHistory(
				params["dodGRzd2F6aDJ3c3xzamFpaDs2ZGQ0bX"]
			)
		);

		this.expose(
			"c1OWgxM3cyamd5ZzNhMDRncmR5aGZjaH",
			{
			"k1OHE0eWYwbWJjM2EwcTZpNTlreGd1eH": { type: "string", isArray: false, isOptional: false },
				"1pdnUwNGE4MGd0M2gxZGc0aGQ4YnF4dz": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(WaterBodyService),
			(controller, params) => controller.createWaterBody(
				params["k1OHE0eWYwbWJjM2EwcTZpNTlreGd1eH"],
				params["1pdnUwNGE4MGd0M2gxZGc0aGQ4YnF4dz"]
			)
		);

		this.expose(
			"Z2N2FlOGd4eXFxeTd6cWdxOWhrbTFqaG",
			{
			"ByZnU3am14ZHhzMGVnb2huazhuanxrdm": { type: "string", isArray: false, isOptional: false },
				"NxczV2dTQ5a2NuY3k5YzVnYWY5ejVwcG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(WaterBodyService),
			(controller, params) => controller.addArea(
				params["ByZnU3am14ZHhzMGVnb2huazhuanxrdm"],
				params["NxczV2dTQ5a2NuY3k5YzVnYWY5ejVwcG"]
			)
		);

		this.expose(
			"lzeXBpN3ZkNzh2ZDRjcG52a2V5NGp1cm",
			{
			"NmdGFuYzU2dnR5YTlmYz4ya2ZzMzg2bG": { type: "string", isArray: false, isOptional: false },
				"gwM2JoMHZhd3Fub3Boamg3Nng2ZmlmMW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(WaterBodyService),
			(controller, params) => controller.rename(
				params["NmdGFuYzU2dnR5YTlmYz4ya2ZzMzg2bG"],
				params["gwM2JoMHZhd3Fub3Boamg3Nng2ZmlmMW"]
			)
		);

		this.expose(
			"o0bTloejIzYWlzcDc0cXBjMTwyYnc1cG",
			{
			"Z4MWJvMmducnpkb2Y0ej5xMnhlaGB4NT": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(WaterBodyService),
			(controller, params) => controller.archive(
				params["Z4MWJvMmducnpkb2Y0ej5xMnhlaGB4NT"]
			)
		);

		this.expose(
			"RiMWozZ3JmNGhvN3RvMTR0bzo4Z3FpbG",
			{
			"dpeH9sdG05MXI4Zm81dWEzaXJvcGMxOW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(WaterBodyService),
			(controller, params) => controller.unarchive(
				params["dpeH9sdG05MXI4Zm81dWEzaXJvcGMxOW"]
			)
		);

		this.expose(
			"QzcWc0dDR4cmllb3dseWFkenE5cTJ3cG",
			{
			"V5NWMycmM3aHV4Z2J3ZGFwdHhzazt4Nm": { type: "date", isArray: false, isOptional: false }
			},
			inject => inject.construct(LoreService),
			(controller, params) => controller.getTimeline(
				params["V5NWMycmM3aHV4Z2J3ZGFwdHhzazt4Nm"]
			)
		);

		this.expose(
			"drb380dnZ0N2c0OHE1dnNoZzdpYTh6Zm",
			{
			"QyOTxjZHRzc3Y5OTEwZnk3YXo5ZTh5cG": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LoreService),
			(controller, params) => controller.getLore(
				params["QyOTxjZHRzc3Y5OTEwZnk3YXo5ZTh5cG"]
			)
		);

		this.expose(
			"RzdX82MnVxd3l4OW52M2k5NWFwZDVlc3",
			{
			"Uzd2B5aG15Zjg1OW5xOHYyc3JmYzExbW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LoreService),
			(controller, params) => controller.getAnswer(
				params["Uzd2B5aG15Zjg1OW5xOHYyc3JmYzExbW"]
			)
		);

		this.expose(
			"JndGZxdHNheXxmNjNjY2J2Z3FsczR0cj",
			{
			"luNWpodDB3OGRqNDEzN2kzOWYwMnJtaz": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LoreService),
			(controller, params) => controller.getProposal(
				params["luNWpodDB3OGRqNDEzN2kzOWYwMnJtaz"]
			)
		);

		this.expose(
			"llNXV4ZmRyZzA5bGNkeHkwNzNraHB1NW",
			{},
			inject => inject.construct(LoreService),
			(controller, params) => controller.prepareNext(
				
			)
		);

		this.expose(
			"Q4cH9zc2V6ZWc4ZzI3eWg1cXowdjlodz",
			{
			"lqZTE4ajphOXZsYWRkY2djeWBiYTpmZW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LoreService),
			(controller, params) => controller.answer(
				params["lqZTE4ajphOXZsYWRkY2djeWBiYTpmZW"]
			)
		);

		this.expose(
			"Zhbnt5a3dsZjJydzRpMHBuamJ3dHBpeT",
			{
			"Ntc2Mxbm8zMThnNXtxbGJibH9yaXlhNH": { type: "string", isArray: false, isOptional: false },
				"dsdHEyY2hpdDY0cmk5MzFibDFqOXpvdT": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LoreService),
			(controller, params) => controller.propose(
				params["Ntc2Mxbm8zMThnNXtxbGJibH9yaXlhNH"],
				params["dsdHEyY2hpdDY0cmk5MzFibDFqOXpvdT"]
			)
		);

		this.expose(
			"Znc2k2MnNrdDA1MnlwbmJtMjQzaHlrOX",
			{
			"ZtZnRmN3lxbWN2NXhza3Q3ZmNhaGJyNm": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LoreService),
			(controller, params) => controller.expand(
				params["ZtZnRmN3lxbWN2NXhza3Q3ZmNhaGJyNm"]
			)
		);

		this.expose(
			"5sMndnOXxqM29zcGRqM2dzanNrbTg2Mz",
			{
			"dsaWxsbXI3NDVyMHV2cHcxb3hzdGIwaW": { type: "string", isArray: false, isOptional: false }
			},
			inject => inject.construct(LoreService),
			(controller, params) => controller.acceptProposal(
				params["dsaWxsbXI3NDVyMHV2cHcxb3hzdGIwaW"]
			)
		)
	}
}

ViewModel.mappings = {
	[BoroughSummaryModel.name]: class ComposedBoroughSummaryModel extends BoroughSummaryModel {
		async map() {
			return {
				activeBoundary: new BoroughBoundaryShapeModel(await BaseServer.unwrap(this.$$model.activeBoundary)),
				district: new DistrictSummaryModel(await BaseServer.unwrap(this.$$model.district)),
				banner: this.$$model.banner,
				color: this.$$model.color,
				contextTagline: this.$$model.contextTagline,
				id: this.$$model.id,
				incorporation: this.$$model.incorporation,
				name: this.$$model.name,
				tag: this.$$model.tag
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get activeBoundary() {
					return ViewModel.mappings[BoroughBoundaryShapeModel.name].getPrefetchingProperties(
						level,
						[...parents, "activeBoundary-BoroughSummaryModel"]
					);
				},
				get district() {
					return ViewModel.mappings[DistrictSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "district-BoroughSummaryModel"]
					);
				},
				banner: true,
				color: true,
				contextTagline: true,
				id: true,
				incorporation: true,
				name: true,
				tag: true
			};
		};

		static toViewModel(data) {
			const item = new BoroughSummaryModel(null);
			"activeBoundary" in data && (item.activeBoundary = data.activeBoundary && ViewModel.mappings[BoroughBoundaryShapeModel.name].toViewModel(data.activeBoundary));
			"district" in data && (item.district = data.district && ViewModel.mappings[DistrictSummaryModel.name].toViewModel(data.district));
			"banner" in data && (item.banner = data.banner === null ? null : `${data.banner}`);
			"color" in data && (item.color = data.color === null ? null : `${data.color}`);
			"contextTagline" in data && (item.contextTagline = data.contextTagline === null ? null : `${data.contextTagline}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"incorporation" in data && (item.incorporation = data.incorporation === null ? null : new Date(data.incorporation));
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);

			return item;
		}

		static async toModel(viewModel: BoroughSummaryModel) {
			let model: Borough;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Borough).find(viewModel.id)
			} else {
				model = new Borough();
			}
			
			"activeBoundary" in viewModel && (model.activeBoundary.id = viewModel.activeBoundary ? viewModel.activeBoundary.id : null);
			"district" in viewModel && (model.district.id = viewModel.district ? viewModel.district.id : null);
			"banner" in viewModel && (model.banner = viewModel.banner === null ? null : `${viewModel.banner}`);
			"color" in viewModel && (model.color = viewModel.color === null ? null : `${viewModel.color}`);
			"contextTagline" in viewModel && (model.contextTagline = viewModel.contextTagline === null ? null : `${viewModel.contextTagline}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"incorporation" in viewModel && (model.incorporation = viewModel.incorporation === null ? null : new Date(viewModel.incorporation));
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);

			return model;
		}
	},
	[BoroughViewModel.name]: class ComposedBoroughViewModel extends BoroughViewModel {
		async map() {
			return {
				boundaries: (await this.$$model.boundaries.includeTree(ViewModel.mappings[BoroughBoundarySummaryModel.name].items).toArray()).map(item => new BoroughBoundarySummaryModel(item)),
				district: new DistrictViewModel(await BaseServer.unwrap(this.$$model.district)),
				activeBoundaryId: this.$$model.activeBoundaryId,
				banner: this.$$model.banner,
				color: this.$$model.color,
				description: this.$$model.description,
				id: this.$$model.id,
				incorporation: this.$$model.incorporation,
				name: this.$$model.name,
				tag: this.$$model.tag
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get boundaries() {
					return ViewModel.mappings[BoroughBoundarySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "boundaries-BoroughViewModel"]
					);
				},
				get district() {
					return ViewModel.mappings[DistrictViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "district-BoroughViewModel"]
					);
				},
				activeBoundaryId: true,
				banner: true,
				color: true,
				description: true,
				id: true,
				incorporation: true,
				name: true,
				tag: true
			};
		};

		static toViewModel(data) {
			const item = new BoroughViewModel(null);
			"boundaries" in data && (item.boundaries = data.boundaries && [...data.boundaries].map(i => ViewModel.mappings[BoroughBoundarySummaryModel.name].toViewModel(i)));
			"district" in data && (item.district = data.district && ViewModel.mappings[DistrictViewModel.name].toViewModel(data.district));
			"activeBoundaryId" in data && (item.activeBoundaryId = data.activeBoundaryId === null ? null : `${data.activeBoundaryId}`);
			"banner" in data && (item.banner = data.banner === null ? null : `${data.banner}`);
			"color" in data && (item.color = data.color === null ? null : `${data.color}`);
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"incorporation" in data && (item.incorporation = data.incorporation === null ? null : new Date(data.incorporation));
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);

			return item;
		}

		static async toModel(viewModel: BoroughViewModel) {
			let model: Borough;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Borough).find(viewModel.id)
			} else {
				model = new Borough();
			}
			
			"boundaries" in viewModel && (null);
			"district" in viewModel && (model.district.id = viewModel.district ? viewModel.district.id : null);
			"activeBoundaryId" in viewModel && (model.activeBoundaryId = viewModel.activeBoundaryId === null ? null : `${viewModel.activeBoundaryId}`);
			"banner" in viewModel && (model.banner = viewModel.banner === null ? null : `${viewModel.banner}`);
			"color" in viewModel && (model.color = viewModel.color === null ? null : `${viewModel.color}`);
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"incorporation" in viewModel && (model.incorporation = viewModel.incorporation === null ? null : new Date(viewModel.incorporation));
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);

			return model;
		}
	},
	[BridgeViewModel.name]: class ComposedBridgeViewModel extends BridgeViewModel {
		async map() {
			return {
				id: this.$$model.id,
				name: this.$$model.name,
				path: this.$$model.path
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				name: true,
				path: true
			};
		};

		static toViewModel(data) {
			const item = new BridgeViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"path" in data && (item.path = data.path === null ? null : `${data.path}`);

			return item;
		}

		static async toModel(viewModel: BridgeViewModel) {
			let model: Bridge;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Bridge).find(viewModel.id)
			} else {
				model = new Bridge();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"path" in viewModel && (model.path = viewModel.path === null ? null : `${viewModel.path}`);

			return model;
		}
	},
	[CompanySummaryModel.name]: class ComposedCompanySummaryModel extends CompanySummaryModel {
		async map() {
			return {
				banner: this.$$model.banner,
				id: this.$$model.id,
				name: this.$$model.name,
				purpose: this.$$model.purpose,
				tag: this.$$model.tag,
				type: this.$$model.type
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				banner: true,
				id: true,
				name: true,
				purpose: true,
				tag: true,
				type: true
			};
		};

		static toViewModel(data) {
			const item = new CompanySummaryModel(null);
			"banner" in data && (item.banner = data.banner === null ? null : `${data.banner}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"purpose" in data && (item.purpose = data.purpose === null ? null : `${data.purpose}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);
			"type" in data && (item.type = data.type === null ? null : data.type);

			return item;
		}

		static async toModel(viewModel: CompanySummaryModel) {
			let model: Company;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Company).find(viewModel.id)
			} else {
				model = new Company();
			}
			
			"banner" in viewModel && (model.banner = viewModel.banner === null ? null : `${viewModel.banner}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"purpose" in viewModel && (model.purpose = viewModel.purpose === null ? null : `${viewModel.purpose}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);
			"type" in viewModel && (model.type = viewModel.type === null ? null : viewModel.type);

			return model;
		}
	},
	[OfficeSummaryModel.name]: class ComposedOfficeSummaryModel extends OfficeSummaryModel {
		async map() {
			return {
				property: new PropertySummaryModel(await BaseServer.unwrap(this.$$model.property)),
				id: this.$$model.id,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get property() {
					return ViewModel.mappings[PropertySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "property-OfficeSummaryModel"]
					);
				},
				id: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new OfficeSummaryModel(null);
			"property" in data && (item.property = data.property && ViewModel.mappings[PropertySummaryModel.name].toViewModel(data.property));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: OfficeSummaryModel) {
			let model: Office;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Office).find(viewModel.id)
			} else {
				model = new Office();
			}
			
			"property" in viewModel && (model.property.id = viewModel.property ? viewModel.property.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[OfficeCapacityViewModel.name]: class ComposedOfficeCapacityViewModel extends OfficeCapacityViewModel {
		async map() {
			return {
				id: this.$$model.id,
				issued: this.$$model.issued,
				size: this.$$model.size
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				issued: true,
				size: true
			};
		};

		static toViewModel(data) {
			const item = new OfficeCapacityViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"issued" in data && (item.issued = data.issued === null ? null : new Date(data.issued));
			"size" in data && (item.size = data.size === null ? null : +data.size);

			return item;
		}

		static async toModel(viewModel: OfficeCapacityViewModel) {
			let model: OfficeCapacity;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(OfficeCapacity).find(viewModel.id)
			} else {
				model = new OfficeCapacity();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"issued" in viewModel && (model.issued = viewModel.issued === null ? null : new Date(viewModel.issued));
			"size" in viewModel && (model.size = viewModel.size === null ? null : +viewModel.size);

			return model;
		}
	},
	[HistoryEntryViewModel.name]: class ComposedHistoryEntryViewModel extends HistoryEntryViewModel {
		async map() {
			return {
				name: this.$$model.name,
				date: this.$$model.date
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				name: true,
				date: true
			};
		};

		static toViewModel(data) {
			const item = new HistoryEntryViewModel(null);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"date" in data && (item.date = data.date === null ? null : new Date(data.date));

			return item;
		}

		static async toModel(viewModel: HistoryEntryViewModel) {
			const model = new HistoryEntry();
			
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"date" in viewModel && (model.date = viewModel.date === null ? null : new Date(viewModel.date));

			return model;
		}
	},
	[PlayerViewModel.name]: class ComposedPlayerViewModel extends PlayerViewModel {
		async map() {
			return {
				id: this.$$model.id,
				username: this.$$model.username
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				username: true
			};
		};

		static toViewModel(data) {
			const item = new PlayerViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"username" in data && (item.username = data.username === null ? null : `${data.username}`);

			return item;
		}

		static async toModel(viewModel: PlayerViewModel) {
			let model: Player;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Player).find(viewModel.id)
			} else {
				model = new Player();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"username" in viewModel && (model.username = viewModel.username === null ? null : `${viewModel.username}`);

			return model;
		}
	},
	[PropertyTypeViewModel.name]: class ComposedPropertyTypeViewModel extends PropertyTypeViewModel {
		async map() {
			return {
				code: this.$$model.code,
				color: this.$$model.color,
				id: this.$$model.id,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				code: true,
				color: true,
				id: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new PropertyTypeViewModel(null);
			"code" in data && (item.code = data.code === null ? null : `${data.code}`);
			"color" in data && (item.color = data.color === null ? null : `${data.color}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: PropertyTypeViewModel) {
			let model: PropertyType;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(PropertyType).find(viewModel.id)
			} else {
				model = new PropertyType();
			}
			
			"code" in viewModel && (model.code = viewModel.code === null ? null : `${viewModel.code}`);
			"color" in viewModel && (model.color = viewModel.color === null ? null : `${viewModel.color}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[PropertySummaryModel.name]: class ComposedPropertySummaryModel extends PropertySummaryModel {
		async map() {
			return {
				activePlotBoundary: new PlotBoundaryShapeModel(await BaseServer.unwrap(this.$$model.activePlotBoundary)),
				borough: new BoroughSummaryModel(await BaseServer.unwrap(this.$$model.borough)),
				historicListingGrade: new HistoricListingGradeViewModel(await BaseServer.unwrap(this.$$model.historicListingGrade)),
				type: new PropertyTypeViewModel(await BaseServer.unwrap(this.$$model.type)),
				created: this.$$model.created,
				deactivated: this.$$model.deactivated,
				id: this.$$model.id,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get activePlotBoundary() {
					return ViewModel.mappings[PlotBoundaryShapeModel.name].getPrefetchingProperties(
						level,
						[...parents, "activePlotBoundary-PropertySummaryModel"]
					);
				},
				get borough() {
					return ViewModel.mappings[BoroughSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "borough-PropertySummaryModel"]
					);
				},
				get historicListingGrade() {
					return ViewModel.mappings[HistoricListingGradeViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "historicListingGrade-PropertySummaryModel"]
					);
				},
				get type() {
					return ViewModel.mappings[PropertyTypeViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "type-PropertySummaryModel"]
					);
				},
				created: true,
				deactivated: true,
				id: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new PropertySummaryModel(null);
			"activePlotBoundary" in data && (item.activePlotBoundary = data.activePlotBoundary && ViewModel.mappings[PlotBoundaryShapeModel.name].toViewModel(data.activePlotBoundary));
			"borough" in data && (item.borough = data.borough && ViewModel.mappings[BoroughSummaryModel.name].toViewModel(data.borough));
			"historicListingGrade" in data && (item.historicListingGrade = data.historicListingGrade && ViewModel.mappings[HistoricListingGradeViewModel.name].toViewModel(data.historicListingGrade));
			"type" in data && (item.type = data.type && ViewModel.mappings[PropertyTypeViewModel.name].toViewModel(data.type));
			"created" in data && (item.created = data.created === null ? null : new Date(data.created));
			"deactivated" in data && (item.deactivated = data.deactivated === null ? null : new Date(data.deactivated));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: PropertySummaryModel) {
			let model: Property;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Property).find(viewModel.id)
			} else {
				model = new Property();
			}
			
			"activePlotBoundary" in viewModel && (model.activePlotBoundary.id = viewModel.activePlotBoundary ? viewModel.activePlotBoundary.id : null);
			"borough" in viewModel && (model.borough.id = viewModel.borough ? viewModel.borough.id : null);
			"historicListingGrade" in viewModel && (model.historicListingGrade.id = viewModel.historicListingGrade ? viewModel.historicListingGrade.id : null);
			"type" in viewModel && (model.type.id = viewModel.type ? viewModel.type.id : null);
			"created" in viewModel && (model.created = viewModel.created === null ? null : new Date(viewModel.created));
			"deactivated" in viewModel && (model.deactivated = viewModel.deactivated === null ? null : new Date(viewModel.deactivated));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[PropertyOverviewModel.name]: class ComposedPropertyOverviewModel extends PropertyOverviewModel {
		async map() {
			return {
				activePlotBoundary: new PlotBoundaryShapeModel(await BaseServer.unwrap(this.$$model.activePlotBoundary)),
				borough: new BoroughSummaryModel(await BaseServer.unwrap(this.$$model.borough)),
				type: new PropertyTypeViewModel(await BaseServer.unwrap(this.$$model.type)),
				id: this.$$model.id,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get activePlotBoundary() {
					return ViewModel.mappings[PlotBoundaryShapeModel.name].getPrefetchingProperties(
						level,
						[...parents, "activePlotBoundary-PropertyOverviewModel"]
					);
				},
				get borough() {
					return ViewModel.mappings[BoroughSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "borough-PropertyOverviewModel"]
					);
				},
				get type() {
					return ViewModel.mappings[PropertyTypeViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "type-PropertyOverviewModel"]
					);
				},
				id: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new PropertyOverviewModel(null);
			"activePlotBoundary" in data && (item.activePlotBoundary = data.activePlotBoundary && ViewModel.mappings[PlotBoundaryShapeModel.name].toViewModel(data.activePlotBoundary));
			"borough" in data && (item.borough = data.borough && ViewModel.mappings[BoroughSummaryModel.name].toViewModel(data.borough));
			"type" in data && (item.type = data.type && ViewModel.mappings[PropertyTypeViewModel.name].toViewModel(data.type));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: PropertyOverviewModel) {
			let model: Property;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Property).find(viewModel.id)
			} else {
				model = new Property();
			}
			
			"activePlotBoundary" in viewModel && (model.activePlotBoundary.id = viewModel.activePlotBoundary ? viewModel.activePlotBoundary.id : null);
			"borough" in viewModel && (model.borough.id = viewModel.borough ? viewModel.borough.id : null);
			"type" in viewModel && (model.type.id = viewModel.type ? viewModel.type.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[PropertyViewModel.name]: class ComposedPropertyViewModel extends PropertyViewModel {
		async map() {
			return {
				borough: new BoroughSummaryModel(await BaseServer.unwrap(this.$$model.borough)),
				historicListingGrade: new HistoricListingGradeViewModel(await BaseServer.unwrap(this.$$model.historicListingGrade)),
				buildings: (await this.$$model.buildings.includeTree(ViewModel.mappings[BuildingSummaryModel.name].items).toArray()).map(item => new BuildingSummaryModel(item)),
				dwellings: (await this.$$model.dwellings.includeTree(ViewModel.mappings[PropertyDwellingViewModel.name].items).toArray()).map(item => new PropertyDwellingViewModel(item)),
				historicListingModifiers: (await this.$$model.historicListingModifiers.includeTree(ViewModel.mappings[PropertyHistoricListingModifierViewModel.name].items).toArray()).map(item => new PropertyHistoricListingModifierViewModel(item)),
				militaryFacilities: (await this.$$model.militaryFacilities.includeTree(ViewModel.mappings[MilitaryFacilityViewModel.name].items).toArray()).map(item => new MilitaryFacilityViewModel(item)),
				offices: (await this.$$model.offices.includeTree(ViewModel.mappings[OfficeViewModel.name].items).toArray()).map(item => new OfficeViewModel(item)),
				owners: (await this.$$model.owners.includeTree(ViewModel.mappings[PropertyOwnerViewModel.name].items).toArray()).map(item => new PropertyOwnerViewModel(item)),
				plotBoundaries: (await this.$$model.plotBoundaries.includeTree(ViewModel.mappings[PlotBoundarySummaryModel.name].items).toArray()).map(item => new PlotBoundarySummaryModel(item)),
				trainStations: (await this.$$model.trainStations.includeTree(ViewModel.mappings[PropertyTrainStationViewModel.name].items).toArray()).map(item => new PropertyTrainStationViewModel(item)),
				type: new PropertyTypeViewModel(await BaseServer.unwrap(this.$$model.type)),
				activePlotBoundaryId: this.$$model.activePlotBoundaryId,
				code: this.$$model.code,
				deactivated: this.$$model.deactivated,
				historicListingRegisteredAt: this.$$model.historicListingRegisteredAt,
				id: this.$$model.id,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get borough() {
					return ViewModel.mappings[BoroughSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "borough-PropertyViewModel"]
					);
				},
				get historicListingGrade() {
					return ViewModel.mappings[HistoricListingGradeViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "historicListingGrade-PropertyViewModel"]
					);
				},
				get buildings() {
					return ViewModel.mappings[BuildingSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "buildings-PropertyViewModel"]
					);
				},
				get dwellings() {
					return ViewModel.mappings[PropertyDwellingViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "dwellings-PropertyViewModel"]
					);
				},
				get historicListingModifiers() {
					return ViewModel.mappings[PropertyHistoricListingModifierViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "historicListingModifiers-PropertyViewModel"]
					);
				},
				get militaryFacilities() {
					return ViewModel.mappings[MilitaryFacilityViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "militaryFacilities-PropertyViewModel"]
					);
				},
				get offices() {
					return ViewModel.mappings[OfficeViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "offices-PropertyViewModel"]
					);
				},
				get owners() {
					return ViewModel.mappings[PropertyOwnerViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "owners-PropertyViewModel"]
					);
				},
				get plotBoundaries() {
					return ViewModel.mappings[PlotBoundarySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "plotBoundaries-PropertyViewModel"]
					);
				},
				get trainStations() {
					return ViewModel.mappings[PropertyTrainStationViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "trainStations-PropertyViewModel"]
					);
				},
				get type() {
					return ViewModel.mappings[PropertyTypeViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "type-PropertyViewModel"]
					);
				},
				activePlotBoundaryId: true,
				code: true,
				deactivated: true,
				historicListingRegisteredAt: true,
				id: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new PropertyViewModel(null);
			"borough" in data && (item.borough = data.borough && ViewModel.mappings[BoroughSummaryModel.name].toViewModel(data.borough));
			"historicListingGrade" in data && (item.historicListingGrade = data.historicListingGrade && ViewModel.mappings[HistoricListingGradeViewModel.name].toViewModel(data.historicListingGrade));
			"buildings" in data && (item.buildings = data.buildings && [...data.buildings].map(i => ViewModel.mappings[BuildingSummaryModel.name].toViewModel(i)));
			"dwellings" in data && (item.dwellings = data.dwellings && [...data.dwellings].map(i => ViewModel.mappings[PropertyDwellingViewModel.name].toViewModel(i)));
			"historicListingModifiers" in data && (item.historicListingModifiers = data.historicListingModifiers && [...data.historicListingModifiers].map(i => ViewModel.mappings[PropertyHistoricListingModifierViewModel.name].toViewModel(i)));
			"militaryFacilities" in data && (item.militaryFacilities = data.militaryFacilities && [...data.militaryFacilities].map(i => ViewModel.mappings[MilitaryFacilityViewModel.name].toViewModel(i)));
			"offices" in data && (item.offices = data.offices && [...data.offices].map(i => ViewModel.mappings[OfficeViewModel.name].toViewModel(i)));
			"owners" in data && (item.owners = data.owners && [...data.owners].map(i => ViewModel.mappings[PropertyOwnerViewModel.name].toViewModel(i)));
			"plotBoundaries" in data && (item.plotBoundaries = data.plotBoundaries && [...data.plotBoundaries].map(i => ViewModel.mappings[PlotBoundarySummaryModel.name].toViewModel(i)));
			"trainStations" in data && (item.trainStations = data.trainStations && [...data.trainStations].map(i => ViewModel.mappings[PropertyTrainStationViewModel.name].toViewModel(i)));
			"type" in data && (item.type = data.type && ViewModel.mappings[PropertyTypeViewModel.name].toViewModel(data.type));
			"activePlotBoundaryId" in data && (item.activePlotBoundaryId = data.activePlotBoundaryId === null ? null : `${data.activePlotBoundaryId}`);
			"code" in data && (item.code = data.code === null ? null : `${data.code}`);
			"deactivated" in data && (item.deactivated = data.deactivated === null ? null : new Date(data.deactivated));
			"historicListingRegisteredAt" in data && (item.historicListingRegisteredAt = data.historicListingRegisteredAt === null ? null : new Date(data.historicListingRegisteredAt));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: PropertyViewModel) {
			let model: Property;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Property).find(viewModel.id)
			} else {
				model = new Property();
			}
			
			"borough" in viewModel && (model.borough.id = viewModel.borough ? viewModel.borough.id : null);
			"historicListingGrade" in viewModel && (model.historicListingGrade.id = viewModel.historicListingGrade ? viewModel.historicListingGrade.id : null);
			"buildings" in viewModel && (null);
			"dwellings" in viewModel && (null);
			"historicListingModifiers" in viewModel && (null);
			"militaryFacilities" in viewModel && (null);
			"offices" in viewModel && (null);
			"owners" in viewModel && (null);
			"plotBoundaries" in viewModel && (null);
			"trainStations" in viewModel && (null);
			"type" in viewModel && (model.type.id = viewModel.type ? viewModel.type.id : null);
			"activePlotBoundaryId" in viewModel && (model.activePlotBoundaryId = viewModel.activePlotBoundaryId === null ? null : `${viewModel.activePlotBoundaryId}`);
			"code" in viewModel && (model.code = viewModel.code === null ? null : `${viewModel.code}`);
			"deactivated" in viewModel && (model.deactivated = viewModel.deactivated === null ? null : new Date(viewModel.deactivated));
			"historicListingRegisteredAt" in viewModel && (model.historicListingRegisteredAt = viewModel.historicListingRegisteredAt === null ? null : new Date(viewModel.historicListingRegisteredAt));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[PropertyOwnerViewModel.name]: class ComposedPropertyOwnerViewModel extends PropertyOwnerViewModel {
		async map() {
			return {
				aquiredValuation: new ValuationSummaryModel(await BaseServer.unwrap(this.$$model.aquiredValuation)),
				owner: new LegalEntityViewModel(await BaseServer.unwrap(this.$$model.owner)),
				aquired: this.$$model.aquired,
				id: this.$$model.id,
				share: this.$$model.share,
				sold: this.$$model.sold
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get aquiredValuation() {
					return ViewModel.mappings[ValuationSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "aquiredValuation-PropertyOwnerViewModel"]
					);
				},
				get owner() {
					return ViewModel.mappings[LegalEntityViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "owner-PropertyOwnerViewModel"]
					);
				},
				aquired: true,
				id: true,
				share: true,
				sold: true
			};
		};

		static toViewModel(data) {
			const item = new PropertyOwnerViewModel(null);
			"aquiredValuation" in data && (item.aquiredValuation = data.aquiredValuation && ViewModel.mappings[ValuationSummaryModel.name].toViewModel(data.aquiredValuation));
			"owner" in data && (item.owner = data.owner && ViewModel.mappings[LegalEntityViewModel.name].toViewModel(data.owner));
			"aquired" in data && (item.aquired = data.aquired === null ? null : new Date(data.aquired));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"share" in data && (item.share = data.share === null ? null : +data.share);
			"sold" in data && (item.sold = data.sold === null ? null : new Date(data.sold));

			return item;
		}

		static async toModel(viewModel: PropertyOwnerViewModel) {
			let model: PropertyOwner;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(PropertyOwner).find(viewModel.id)
			} else {
				model = new PropertyOwner();
			}
			
			"aquiredValuation" in viewModel && (model.aquiredValuation.id = viewModel.aquiredValuation ? viewModel.aquiredValuation.id : null);
			"owner" in viewModel && (model.owner.id = viewModel.owner ? viewModel.owner.id : null);
			"aquired" in viewModel && (model.aquired = viewModel.aquired === null ? null : new Date(viewModel.aquired));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"share" in viewModel && (model.share = viewModel.share === null ? null : +viewModel.share);
			"sold" in viewModel && (model.sold = viewModel.sold === null ? null : new Date(viewModel.sold));

			return model;
		}
	},
	[PropertyDwellingViewModel.name]: class ComposedPropertyDwellingViewModel extends PropertyDwellingViewModel {
		async map() {
			return {
				tenants: (await this.$$model.tenants.includeTree(ViewModel.mappings[TenantViewModel.name].items).toArray()).map(item => new TenantViewModel(item)),
				id: this.$$model.id
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get tenants() {
					return ViewModel.mappings[TenantViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "tenants-PropertyDwellingViewModel"]
					);
				},
				id: true
			};
		};

		static toViewModel(data) {
			const item = new PropertyDwellingViewModel(null);
			"tenants" in data && (item.tenants = data.tenants && [...data.tenants].map(i => ViewModel.mappings[TenantViewModel.name].toViewModel(i)));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);

			return item;
		}

		static async toModel(viewModel: PropertyDwellingViewModel) {
			let model: Dwelling;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Dwelling).find(viewModel.id)
			} else {
				model = new Dwelling();
			}
			
			"tenants" in viewModel && (null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);

			return model;
		}
	},
	[TenantViewModel.name]: class ComposedTenantViewModel extends TenantViewModel {
		async map() {
			return {
				inhabitant: new ResidentSummaryModel(await BaseServer.unwrap(this.$$model.inhabitant)),
				end: this.$$model.end,
				id: this.$$model.id,
				start: this.$$model.start
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get inhabitant() {
					return ViewModel.mappings[ResidentSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "inhabitant-TenantViewModel"]
					);
				},
				end: true,
				id: true,
				start: true
			};
		};

		static toViewModel(data) {
			const item = new TenantViewModel(null);
			"inhabitant" in data && (item.inhabitant = data.inhabitant && ViewModel.mappings[ResidentSummaryModel.name].toViewModel(data.inhabitant));
			"end" in data && (item.end = data.end === null ? null : new Date(data.end));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"start" in data && (item.start = data.start === null ? null : new Date(data.start));

			return item;
		}

		static async toModel(viewModel: TenantViewModel) {
			let model: Tenancy;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Tenancy).find(viewModel.id)
			} else {
				model = new Tenancy();
			}
			
			"inhabitant" in viewModel && (model.inhabitant.id = viewModel.inhabitant ? viewModel.inhabitant.id : null);
			"end" in viewModel && (model.end = viewModel.end === null ? null : new Date(viewModel.end));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"start" in viewModel && (model.start = viewModel.start === null ? null : new Date(viewModel.start));

			return model;
		}
	},
	[SquareViewModel.name]: class ComposedSquareViewModel extends SquareViewModel {
		async map() {
			return {
				boundaries: (await this.$$model.boundaries.includeTree(ViewModel.mappings[SquareBoundarySummaryModel.name].items).toArray()).map(item => new SquareBoundarySummaryModel(item)),
				activeBoundaryId: this.$$model.activeBoundaryId,
				id: this.$$model.id,
				name: this.$$model.name,
				tag: this.$$model.tag
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get boundaries() {
					return ViewModel.mappings[SquareBoundarySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "boundaries-SquareViewModel"]
					);
				},
				activeBoundaryId: true,
				id: true,
				name: true,
				tag: true
			};
		};

		static toViewModel(data) {
			const item = new SquareViewModel(null);
			"boundaries" in data && (item.boundaries = data.boundaries && [...data.boundaries].map(i => ViewModel.mappings[SquareBoundarySummaryModel.name].toViewModel(i)));
			"activeBoundaryId" in data && (item.activeBoundaryId = data.activeBoundaryId === null ? null : `${data.activeBoundaryId}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);

			return item;
		}

		static async toModel(viewModel: SquareViewModel) {
			let model: Square;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Square).find(viewModel.id)
			} else {
				model = new Square();
			}
			
			"boundaries" in viewModel && (null);
			"activeBoundaryId" in viewModel && (model.activeBoundaryId = viewModel.activeBoundaryId === null ? null : `${viewModel.activeBoundaryId}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);

			return model;
		}
	},
	[SquareBoundarySummaryModel.name]: class ComposedSquareBoundarySummaryModel extends SquareBoundarySummaryModel {
		async map() {
			return {
				changeComment: this.$$model.changeComment,
				created: this.$$model.created,
				id: this.$$model.id,
				shape: this.$$model.shape
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				changeComment: true,
				created: true,
				id: true,
				shape: true
			};
		};

		static toViewModel(data) {
			const item = new SquareBoundarySummaryModel(null);
			"changeComment" in data && (item.changeComment = data.changeComment === null ? null : `${data.changeComment}`);
			"created" in data && (item.created = data.created === null ? null : new Date(data.created));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"shape" in data && (item.shape = data.shape === null ? null : `${data.shape}`);

			return item;
		}

		static async toModel(viewModel: SquareBoundarySummaryModel) {
			let model: SquareBoundary;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(SquareBoundary).find(viewModel.id)
			} else {
				model = new SquareBoundary();
			}
			
			"changeComment" in viewModel && (model.changeComment = viewModel.changeComment === null ? null : `${viewModel.changeComment}`);
			"created" in viewModel && (model.created = viewModel.created === null ? null : new Date(viewModel.created));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"shape" in viewModel && (model.shape = viewModel.shape === null ? null : `${viewModel.shape}`);

			return model;
		}
	},
	[FilledSquarePlotModel.name]: class ComposedFilledSquarePlotModel extends FilledSquarePlotModel {
		async map() {
			return {
				shape: this.$$model.shape
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				shape: true
			};
		};

		static toViewModel(data) {
			const item = new FilledSquarePlotModel(null);
			"shape" in data && (item.shape = data.shape === null ? null : `${data.shape}`);

			return item;
		}

		static async toModel(viewModel: FilledSquarePlotModel) {
			const model = new FilledSquarePlot();
			
			"shape" in viewModel && (model.shape = viewModel.shape === null ? null : `${viewModel.shape}`);

			return model;
		}
	},
	[FilledSquareSummaryModel.name]: class ComposedFilledSquareSummaryModel extends FilledSquareSummaryModel {
		async map() {
			return {
				plots: (await this.$$model.plots.includeTree(ViewModel.mappings[FilledSquarePlotModel.name].items).toArray()).map(item => new FilledSquarePlotModel(item)),
				created: this.$$model.created,
				id: this.$$model.id
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get plots() {
					return ViewModel.mappings[FilledSquarePlotModel.name].getPrefetchingProperties(
						level,
						[...parents, "plots-FilledSquareSummaryModel"]
					);
				},
				created: true,
				id: true
			};
		};

		static toViewModel(data) {
			const item = new FilledSquareSummaryModel(null);
			"plots" in data && (item.plots = data.plots && [...data.plots].map(i => ViewModel.mappings[FilledSquarePlotModel.name].toViewModel(i)));
			"created" in data && (item.created = data.created === null ? null : new Date(data.created));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);

			return item;
		}

		static async toModel(viewModel: FilledSquareSummaryModel) {
			let model: FilledSquare;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(FilledSquare).find(viewModel.id)
			} else {
				model = new FilledSquare();
			}
			
			"plots" in viewModel && (null);
			"created" in viewModel && (model.created = viewModel.created === null ? null : new Date(viewModel.created));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);

			return model;
		}
	},
	[SquareFillHistoryModel.name]: class ComposedSquareFillHistoryModel extends SquareFillHistoryModel {
		async map() {
			return {
				fills: (await this.$$model.fills.includeTree(ViewModel.mappings[FilledSquareSummaryModel.name].items).toArray()).map(item => new FilledSquareSummaryModel(item)),
				activeFillId: this.$$model.activeFillId
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get fills() {
					return ViewModel.mappings[FilledSquareSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "fills-SquareFillHistoryModel"]
					);
				},
				activeFillId: true
			};
		};

		static toViewModel(data) {
			const item = new SquareFillHistoryModel(null);
			"fills" in data && (item.fills = data.fills && [...data.fills].map(i => ViewModel.mappings[FilledSquareSummaryModel.name].toViewModel(i)));
			"activeFillId" in data && (item.activeFillId = data.activeFillId === null ? null : `${data.activeFillId}`);

			return item;
		}

		static async toModel(viewModel: SquareFillHistoryModel) {
			const model = new Square();
			
			"fills" in viewModel && (null);
			"activeFillId" in viewModel && (model.activeFillId = viewModel.activeFillId === null ? null : `${viewModel.activeFillId}`);

			return model;
		}
	},
	[StreetViewModel.name]: class ComposedStreetViewModel extends StreetViewModel {
		async map() {
			return {
				routes: (await this.$$model.routes.includeTree(ViewModel.mappings[StreetRouteSummaryModel.name].items).toArray()).map(item => new StreetRouteSummaryModel(item)),
				activeRouteId: this.$$model.activeRouteId,
				id: this.$$model.id,
				name: this.$$model.name,
				shortName: this.$$model.shortName,
				size: this.$$model.size
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get routes() {
					return ViewModel.mappings[StreetRouteSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "routes-StreetViewModel"]
					);
				},
				activeRouteId: true,
				id: true,
				name: true,
				shortName: true,
				size: true
			};
		};

		static toViewModel(data) {
			const item = new StreetViewModel(null);
			"routes" in data && (item.routes = data.routes && [...data.routes].map(i => ViewModel.mappings[StreetRouteSummaryModel.name].toViewModel(i)));
			"activeRouteId" in data && (item.activeRouteId = data.activeRouteId === null ? null : `${data.activeRouteId}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"shortName" in data && (item.shortName = data.shortName === null ? null : `${data.shortName}`);
			"size" in data && (item.size = data.size === null ? null : +data.size);

			return item;
		}

		static async toModel(viewModel: StreetViewModel) {
			let model: Street;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Street).find(viewModel.id)
			} else {
				model = new Street();
			}
			
			"routes" in viewModel && (null);
			"activeRouteId" in viewModel && (model.activeRouteId = viewModel.activeRouteId === null ? null : `${viewModel.activeRouteId}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"shortName" in viewModel && (model.shortName = viewModel.shortName === null ? null : `${viewModel.shortName}`);
			"size" in viewModel && (model.size = viewModel.size === null ? null : +viewModel.size);

			return model;
		}
	},
	[StreetRouteSummaryModel.name]: class ComposedStreetRouteSummaryModel extends StreetRouteSummaryModel {
		async map() {
			return {
				changeComment: this.$$model.changeComment,
				created: this.$$model.created,
				id: this.$$model.id,
				path: this.$$model.path
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				changeComment: true,
				created: true,
				id: true,
				path: true
			};
		};

		static toViewModel(data) {
			const item = new StreetRouteSummaryModel(null);
			"changeComment" in data && (item.changeComment = data.changeComment === null ? null : `${data.changeComment}`);
			"created" in data && (item.created = data.created === null ? null : new Date(data.created));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"path" in data && (item.path = data.path === null ? null : `${data.path}`);

			return item;
		}

		static async toModel(viewModel: StreetRouteSummaryModel) {
			let model: StreetRoute;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(StreetRoute).find(viewModel.id)
			} else {
				model = new StreetRoute();
			}
			
			"changeComment" in viewModel && (model.changeComment = viewModel.changeComment === null ? null : `${viewModel.changeComment}`);
			"created" in viewModel && (model.created = viewModel.created === null ? null : new Date(viewModel.created));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"path" in viewModel && (model.path = viewModel.path === null ? null : `${viewModel.path}`);

			return model;
		}
	},
	[FilledStreetPlotModel.name]: class ComposedFilledStreetPlotModel extends FilledStreetPlotModel {
		async map() {
			return {
				shape: this.$$model.shape
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				shape: true
			};
		};

		static toViewModel(data) {
			const item = new FilledStreetPlotModel(null);
			"shape" in data && (item.shape = data.shape === null ? null : `${data.shape}`);

			return item;
		}

		static async toModel(viewModel: FilledStreetPlotModel) {
			const model = new FilledStreetPlot();
			
			"shape" in viewModel && (model.shape = viewModel.shape === null ? null : `${viewModel.shape}`);

			return model;
		}
	},
	[FilledStreetSummaryModel.name]: class ComposedFilledStreetSummaryModel extends FilledStreetSummaryModel {
		async map() {
			return {
				plots: (await this.$$model.plots.includeTree(ViewModel.mappings[FilledStreetPlotModel.name].items).toArray()).map(item => new FilledStreetPlotModel(item)),
				created: this.$$model.created,
				id: this.$$model.id
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get plots() {
					return ViewModel.mappings[FilledStreetPlotModel.name].getPrefetchingProperties(
						level,
						[...parents, "plots-FilledStreetSummaryModel"]
					);
				},
				created: true,
				id: true
			};
		};

		static toViewModel(data) {
			const item = new FilledStreetSummaryModel(null);
			"plots" in data && (item.plots = data.plots && [...data.plots].map(i => ViewModel.mappings[FilledStreetPlotModel.name].toViewModel(i)));
			"created" in data && (item.created = data.created === null ? null : new Date(data.created));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);

			return item;
		}

		static async toModel(viewModel: FilledStreetSummaryModel) {
			let model: FilledStreet;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(FilledStreet).find(viewModel.id)
			} else {
				model = new FilledStreet();
			}
			
			"plots" in viewModel && (null);
			"created" in viewModel && (model.created = viewModel.created === null ? null : new Date(viewModel.created));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);

			return model;
		}
	},
	[StreetFillHistoryModel.name]: class ComposedStreetFillHistoryModel extends StreetFillHistoryModel {
		async map() {
			return {
				fills: (await this.$$model.fills.includeTree(ViewModel.mappings[FilledStreetSummaryModel.name].items).toArray()).map(item => new FilledStreetSummaryModel(item)),
				activeFillId: this.$$model.activeFillId
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get fills() {
					return ViewModel.mappings[FilledStreetSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "fills-StreetFillHistoryModel"]
					);
				},
				activeFillId: true
			};
		};

		static toViewModel(data) {
			const item = new StreetFillHistoryModel(null);
			"fills" in data && (item.fills = data.fills && [...data.fills].map(i => ViewModel.mappings[FilledStreetSummaryModel.name].toViewModel(i)));
			"activeFillId" in data && (item.activeFillId = data.activeFillId === null ? null : `${data.activeFillId}`);

			return item;
		}

		static async toModel(viewModel: StreetFillHistoryModel) {
			const model = new Street();
			
			"fills" in viewModel && (null);
			"activeFillId" in viewModel && (model.activeFillId = viewModel.activeFillId === null ? null : `${viewModel.activeFillId}`);

			return model;
		}
	},
	[WaterBodyViewModel.name]: class ComposedWaterBodyViewModel extends WaterBodyViewModel {
		async map() {
			return {
				areas: (await this.$$model.areas.includeTree(ViewModel.mappings[WaterBodyAreaViewModel.name].items).toArray()).map(item => new WaterBodyAreaViewModel(item)),
				id: this.$$model.id,
				name: this.$$model.name,
				tag: this.$$model.tag
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get areas() {
					return ViewModel.mappings[WaterBodyAreaViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "areas-WaterBodyViewModel"]
					);
				},
				id: true,
				name: true,
				tag: true
			};
		};

		static toViewModel(data) {
			const item = new WaterBodyViewModel(null);
			"areas" in data && (item.areas = data.areas && [...data.areas].map(i => ViewModel.mappings[WaterBodyAreaViewModel.name].toViewModel(i)));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);

			return item;
		}

		static async toModel(viewModel: WaterBodyViewModel) {
			let model: WaterBody;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(WaterBody).find(viewModel.id)
			} else {
				model = new WaterBody();
			}
			
			"areas" in viewModel && (null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);

			return model;
		}
	},
	[WaterBodyAreaViewModel.name]: class ComposedWaterBodyAreaViewModel extends WaterBodyAreaViewModel {
		async map() {
			return {
				archived: this.$$model.archived,
				created: this.$$model.created,
				id: this.$$model.id,
				shape: this.$$model.shape
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				archived: true,
				created: true,
				id: true,
				shape: true
			};
		};

		static toViewModel(data) {
			const item = new WaterBodyAreaViewModel(null);
			"archived" in data && (item.archived = data.archived === null ? null : new Date(data.archived));
			"created" in data && (item.created = data.created === null ? null : new Date(data.created));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"shape" in data && (item.shape = data.shape === null ? null : `${data.shape}`);

			return item;
		}

		static async toModel(viewModel: WaterBodyAreaViewModel) {
			let model: WaterBodyArea;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(WaterBodyArea).find(viewModel.id)
			} else {
				model = new WaterBodyArea();
			}
			
			"archived" in viewModel && (model.archived = viewModel.archived === null ? null : new Date(viewModel.archived));
			"created" in viewModel && (model.created = viewModel.created === null ? null : new Date(viewModel.created));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"shape" in viewModel && (model.shape = viewModel.shape === null ? null : `${viewModel.shape}`);

			return model;
		}
	},
	[FilledWaterBodyPlotModel.name]: class ComposedFilledWaterBodyPlotModel extends FilledWaterBodyPlotModel {
		async map() {
			return {
				shape: this.$$model.shape
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				shape: true
			};
		};

		static toViewModel(data) {
			const item = new FilledWaterBodyPlotModel(null);
			"shape" in data && (item.shape = data.shape === null ? null : `${data.shape}`);

			return item;
		}

		static async toModel(viewModel: FilledWaterBodyPlotModel) {
			const model = new FilledWaterBodyPlot();
			
			"shape" in viewModel && (model.shape = viewModel.shape === null ? null : `${viewModel.shape}`);

			return model;
		}
	},
	[FilledWaterBodySummaryModel.name]: class ComposedFilledWaterBodySummaryModel extends FilledWaterBodySummaryModel {
		async map() {
			return {
				plots: (await this.$$model.plots.includeTree(ViewModel.mappings[FilledWaterBodyPlotModel.name].items).toArray()).map(item => new FilledWaterBodyPlotModel(item)),
				created: this.$$model.created,
				id: this.$$model.id
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get plots() {
					return ViewModel.mappings[FilledWaterBodyPlotModel.name].getPrefetchingProperties(
						level,
						[...parents, "plots-FilledWaterBodySummaryModel"]
					);
				},
				created: true,
				id: true
			};
		};

		static toViewModel(data) {
			const item = new FilledWaterBodySummaryModel(null);
			"plots" in data && (item.plots = data.plots && [...data.plots].map(i => ViewModel.mappings[FilledWaterBodyPlotModel.name].toViewModel(i)));
			"created" in data && (item.created = data.created === null ? null : new Date(data.created));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);

			return item;
		}

		static async toModel(viewModel: FilledWaterBodySummaryModel) {
			let model: FilledWaterBody;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(FilledWaterBody).find(viewModel.id)
			} else {
				model = new FilledWaterBody();
			}
			
			"plots" in viewModel && (null);
			"created" in viewModel && (model.created = viewModel.created === null ? null : new Date(viewModel.created));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);

			return model;
		}
	},
	[WaterBodyFillHistoryModel.name]: class ComposedWaterBodyFillHistoryModel extends WaterBodyFillHistoryModel {
		async map() {
			return {
				fills: (await this.$$model.fills.includeTree(ViewModel.mappings[FilledWaterBodySummaryModel.name].items).toArray()).map(item => new FilledWaterBodySummaryModel(item)),
				activeFillId: this.$$model.activeFillId
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get fills() {
					return ViewModel.mappings[FilledWaterBodySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "fills-WaterBodyFillHistoryModel"]
					);
				},
				activeFillId: true
			};
		};

		static toViewModel(data) {
			const item = new WaterBodyFillHistoryModel(null);
			"fills" in data && (item.fills = data.fills && [...data.fills].map(i => ViewModel.mappings[FilledWaterBodySummaryModel.name].toViewModel(i)));
			"activeFillId" in data && (item.activeFillId = data.activeFillId === null ? null : `${data.activeFillId}`);

			return item;
		}

		static async toModel(viewModel: WaterBodyFillHistoryModel) {
			const model = new WaterBody();
			
			"fills" in viewModel && (null);
			"activeFillId" in viewModel && (model.activeFillId = viewModel.activeFillId === null ? null : `${viewModel.activeFillId}`);

			return model;
		}
	},
	[WorkOfferSummaryModel.name]: class ComposedWorkOfferSummaryModel extends WorkOfferSummaryModel {
		async map() {
			return {
				closed: this.$$model.closed,
				count: this.$$model.count,
				id: this.$$model.id,
				title: this.$$model.title
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				closed: true,
				count: true,
				id: true,
				title: true
			};
		};

		static toViewModel(data) {
			const item = new WorkOfferSummaryModel(null);
			"closed" in data && (item.closed = data.closed === null ? null : new Date(data.closed));
			"count" in data && (item.count = data.count === null ? null : +data.count);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);

			return item;
		}

		static async toModel(viewModel: WorkOfferSummaryModel) {
			let model: WorkOffer;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(WorkOffer).find(viewModel.id)
			} else {
				model = new WorkOffer();
			}
			
			"closed" in viewModel && (model.closed = viewModel.closed === null ? null : new Date(viewModel.closed));
			"count" in viewModel && (model.count = viewModel.count === null ? null : +viewModel.count);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);

			return model;
		}
	},
	[WorkContractSummaryModel.name]: class ComposedWorkContractSummaryModel extends WorkContractSummaryModel {
		async map() {
			return {
				canceled: this.$$model.canceled,
				dailySalary: this.$$model.dailySalary,
				id: this.$$model.id,
				signed: this.$$model.signed
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				canceled: true,
				dailySalary: true,
				id: true,
				signed: true
			};
		};

		static toViewModel(data) {
			const item = new WorkContractSummaryModel(null);
			"canceled" in data && (item.canceled = data.canceled === null ? null : new Date(data.canceled));
			"dailySalary" in data && (item.dailySalary = data.dailySalary === null ? null : +data.dailySalary);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"signed" in data && (item.signed = data.signed === null ? null : new Date(data.signed));

			return item;
		}

		static async toModel(viewModel: WorkContractSummaryModel) {
			let model: WorkContract;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(WorkContract).find(viewModel.id)
			} else {
				model = new WorkContract();
			}
			
			"canceled" in viewModel && (model.canceled = viewModel.canceled === null ? null : new Date(viewModel.canceled));
			"dailySalary" in viewModel && (model.dailySalary = viewModel.dailySalary === null ? null : +viewModel.dailySalary);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"signed" in viewModel && (model.signed = viewModel.signed === null ? null : new Date(viewModel.signed));

			return model;
		}
	},
	[BoroughBoundaryShapeModel.name]: class ComposedBoroughBoundaryShapeModel extends BoroughBoundaryShapeModel {
		async map() {
			return {
				id: this.$$model.id,
				shape: this.$$model.shape
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				shape: true
			};
		};

		static toViewModel(data) {
			const item = new BoroughBoundaryShapeModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"shape" in data && (item.shape = data.shape === null ? null : `${data.shape}`);

			return item;
		}

		static async toModel(viewModel: BoroughBoundaryShapeModel) {
			let model: BoroughBoundary;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(BoroughBoundary).find(viewModel.id)
			} else {
				model = new BoroughBoundary();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"shape" in viewModel && (model.shape = viewModel.shape === null ? null : `${viewModel.shape}`);

			return model;
		}
	},
	[ChangeFrameViewModel.name]: class ComposedChangeFrameViewModel extends ChangeFrameViewModel {
		async map() {
			return {
				hash: this.$$model.hash,
				captured: this.$$model.captured
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				hash: true,
				captured: true
			};
		};

		static toViewModel(data) {
			const item = new ChangeFrameViewModel(null);
			"hash" in data && (item.hash = data.hash === null ? null : `${data.hash}`);
			"captured" in data && (item.captured = data.captured === null ? null : new Date(data.captured));

			return item;
		}

		static async toModel(viewModel: ChangeFrameViewModel) {
			const model = new ChangeFrame();
			
			"hash" in viewModel && (model.hash = viewModel.hash === null ? null : `${viewModel.hash}`);
			"captured" in viewModel && (model.captured = viewModel.captured === null ? null : new Date(viewModel.captured));

			return model;
		}
	},
	[CityViewModel.name]: class ComposedCityViewModel extends CityViewModel {
		async map() {
			return {
				centerX: this.$$model.centerX,
				centerY: this.$$model.centerY,
				description: this.$$model.description,
				id: this.$$model.id,
				incorporated: this.$$model.incorporated,
				mainImpressionId: this.$$model.mainImpressionId,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				centerX: true,
				centerY: true,
				description: true,
				id: true,
				incorporated: true,
				mainImpressionId: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new CityViewModel(null);
			"centerX" in data && (item.centerX = data.centerX === null ? null : +data.centerX);
			"centerY" in data && (item.centerY = data.centerY === null ? null : +data.centerY);
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"incorporated" in data && (item.incorporated = data.incorporated === null ? null : new Date(data.incorporated));
			"mainImpressionId" in data && (item.mainImpressionId = data.mainImpressionId === null ? null : `${data.mainImpressionId}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: CityViewModel) {
			let model: City;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(City).find(viewModel.id)
			} else {
				model = new City();
			}
			
			"centerX" in viewModel && (model.centerX = viewModel.centerX === null ? null : +viewModel.centerX);
			"centerY" in viewModel && (model.centerY = viewModel.centerY === null ? null : +viewModel.centerY);
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"incorporated" in viewModel && (model.incorporated = viewModel.incorporated === null ? null : new Date(viewModel.incorporated));
			"mainImpressionId" in viewModel && (model.mainImpressionId = viewModel.mainImpressionId === null ? null : `${viewModel.mainImpressionId}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[EpochTimelineModel.name]: class ComposedEpochTimelineModel extends EpochTimelineModel {
		async map() {
			return {
				end: this.$$model.end,
				id: this.$$model.id,
				offset: this.$$model.offset,
				rate: this.$$model.rate,
				start: this.$$model.start
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				end: true,
				id: true,
				offset: true,
				rate: true,
				start: true
			};
		};

		static toViewModel(data) {
			const item = new EpochTimelineModel(null);
			"end" in data && (item.end = data.end === null ? null : new Date(data.end));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"offset" in data && (item.offset = data.offset === null ? null : +data.offset);
			"rate" in data && (item.rate = data.rate === null ? null : +data.rate);
			"start" in data && (item.start = data.start === null ? null : new Date(data.start));

			return item;
		}

		static async toModel(viewModel: EpochTimelineModel) {
			let model: Epoch;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Epoch).find(viewModel.id)
			} else {
				model = new Epoch();
			}
			
			"end" in viewModel && (model.end = viewModel.end === null ? null : new Date(viewModel.end));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"offset" in viewModel && (model.offset = viewModel.offset === null ? null : +viewModel.offset);
			"rate" in viewModel && (model.rate = viewModel.rate === null ? null : +viewModel.rate);
			"start" in viewModel && (model.start = viewModel.start === null ? null : new Date(viewModel.start));

			return model;
		}
	},
	[PlayerPositionViewModel.name]: class ComposedPlayerPositionViewModel extends PlayerPositionViewModel {
		async map() {
			return {
				id: this.$$model.id,
				x: this.$$model.x,
				y: this.$$model.y,
				time: this.$$model.time,
				username: this.$$model.username
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				x: true,
				y: true,
				time: true,
				username: true
			};
		};

		static toViewModel(data) {
			const item = new PlayerPositionViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"x" in data && (item.x = data.x === null ? null : +data.x);
			"y" in data && (item.y = data.y === null ? null : +data.y);
			"time" in data && (item.time = data.time === null ? null : new Date(data.time));
			"username" in data && (item.username = data.username === null ? null : `${data.username}`);

			return item;
		}

		static async toModel(viewModel: PlayerPositionViewModel) {
			let model: PlayerPositionView;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(PlayerPositionView).find(viewModel.id)
			} else {
				model = new PlayerPositionView();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"x" in viewModel && (model.x = viewModel.x === null ? null : +viewModel.x);
			"y" in viewModel && (model.y = viewModel.y === null ? null : +viewModel.y);
			"time" in viewModel && (model.time = viewModel.time === null ? null : new Date(viewModel.time));
			"username" in viewModel && (model.username = viewModel.username === null ? null : `${viewModel.username}`);

			return model;
		}
	},
	[HistoricListingGradeViewModel.name]: class ComposedHistoricListingGradeViewModel extends HistoricListingGradeViewModel {
		async map() {
			return {
				description: this.$$model.description,
				grade: this.$$model.grade,
				id: this.$$model.id,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				description: true,
				grade: true,
				id: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new HistoricListingGradeViewModel(null);
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"grade" in data && (item.grade = data.grade === null ? null : +data.grade);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: HistoricListingGradeViewModel) {
			let model: HistoricListingGrade;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(HistoricListingGrade).find(viewModel.id)
			} else {
				model = new HistoricListingGrade();
			}
			
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"grade" in viewModel && (model.grade = viewModel.grade === null ? null : +viewModel.grade);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[PropertyHistoricListingModifierViewModel.name]: class ComposedPropertyHistoricListingModifierViewModel extends PropertyHistoricListingModifierViewModel {
		async map() {
			return {
				historicListingModifier: new HistoricListingModifierViewModel(await BaseServer.unwrap(this.$$model.historicListingModifier)),
				id: this.$$model.id
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get historicListingModifier() {
					return ViewModel.mappings[HistoricListingModifierViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "historicListingModifier-PropertyHistoricListingModifierViewModel"]
					);
				},
				id: true
			};
		};

		static toViewModel(data) {
			const item = new PropertyHistoricListingModifierViewModel(null);
			"historicListingModifier" in data && (item.historicListingModifier = data.historicListingModifier && ViewModel.mappings[HistoricListingModifierViewModel.name].toViewModel(data.historicListingModifier));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);

			return item;
		}

		static async toModel(viewModel: PropertyHistoricListingModifierViewModel) {
			let model: PropertyHistoricListingModifier;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(PropertyHistoricListingModifier).find(viewModel.id)
			} else {
				model = new PropertyHistoricListingModifier();
			}
			
			"historicListingModifier" in viewModel && (model.historicListingModifier.id = viewModel.historicListingModifier ? viewModel.historicListingModifier.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);

			return model;
		}
	},
	[HistoricListingModifierViewModel.name]: class ComposedHistoricListingModifierViewModel extends HistoricListingModifierViewModel {
		async map() {
			return {
				description: this.$$model.description,
				id: this.$$model.id,
				name: this.$$model.name,
				shortName: this.$$model.shortName
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				description: true,
				id: true,
				name: true,
				shortName: true
			};
		};

		static toViewModel(data) {
			const item = new HistoricListingModifierViewModel(null);
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"shortName" in data && (item.shortName = data.shortName === null ? null : `${data.shortName}`);

			return item;
		}

		static async toModel(viewModel: HistoricListingModifierViewModel) {
			let model: HistoricListingModifier;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(HistoricListingModifier).find(viewModel.id)
			} else {
				model = new HistoricListingModifier();
			}
			
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"shortName" in viewModel && (model.shortName = viewModel.shortName === null ? null : `${viewModel.shortName}`);

			return model;
		}
	},
	[ImpressionViewModel.name]: class ComposedImpressionViewModel extends ImpressionViewModel {
		async map() {
			return {
				id: this.$$model.id,
				title: this.$$model.title
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				title: true
			};
		};

		static toViewModel(data) {
			const item = new ImpressionViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);

			return item;
		}

		static async toModel(viewModel: ImpressionViewModel) {
			let model: Impression;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Impression).find(viewModel.id)
			} else {
				model = new Impression();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);

			return model;
		}
	},
	[ItemContextSummaryModel.name]: class ComposedItemContextSummaryModel extends ItemContextSummaryModel {
		async map() {
			return {
				id: this.$$model.id,
				itemId: this.$$model.itemId,
				name: this.$$model.name,
				tagline: this.$$model.tagline
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				itemId: true,
				name: true,
				tagline: true
			};
		};

		static toViewModel(data) {
			const item = new ItemContextSummaryModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"itemId" in data && (item.itemId = data.itemId === null ? null : `${data.itemId}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"tagline" in data && (item.tagline = data.tagline === null ? null : `${data.tagline}`);

			return item;
		}

		static async toModel(viewModel: ItemContextSummaryModel) {
			let model: ItemContext;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ItemContext).find(viewModel.id)
			} else {
				model = new ItemContext();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"itemId" in viewModel && (model.itemId = viewModel.itemId === null ? null : `${viewModel.itemId}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"tagline" in viewModel && (model.tagline = viewModel.tagline === null ? null : `${viewModel.tagline}`);

			return model;
		}
	},
	[ItemContextLinkViewModel.name]: class ComposedItemContextLinkViewModel extends ItemContextLinkViewModel {
		async map() {
			return {
				target: new ItemContextSummaryModel(await BaseServer.unwrap(this.$$model.target)),
				connection: this.$$model.connection,
				id: this.$$model.id
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get target() {
					return ViewModel.mappings[ItemContextSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "target-ItemContextLinkViewModel"]
					);
				},
				connection: true,
				id: true
			};
		};

		static toViewModel(data) {
			const item = new ItemContextLinkViewModel(null);
			"target" in data && (item.target = data.target && ViewModel.mappings[ItemContextSummaryModel.name].toViewModel(data.target));
			"connection" in data && (item.connection = data.connection === null ? null : `${data.connection}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);

			return item;
		}

		static async toModel(viewModel: ItemContextLinkViewModel) {
			let model: ItemContextLink;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ItemContextLink).find(viewModel.id)
			} else {
				model = new ItemContextLink();
			}
			
			"target" in viewModel && (model.target.id = viewModel.target ? viewModel.target.id : null);
			"connection" in viewModel && (model.connection = viewModel.connection === null ? null : `${viewModel.connection}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);

			return model;
		}
	},
	[ItemContextFragmentViewModel.name]: class ComposedItemContextFragmentViewModel extends ItemContextFragmentViewModel {
		async map() {
			return {
				content: this.$$model.content,
				id: this.$$model.id,
				rank: this.$$model.rank,
				title: this.$$model.title
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				content: true,
				id: true,
				rank: true,
				title: true
			};
		};

		static toViewModel(data) {
			const item = new ItemContextFragmentViewModel(null);
			"content" in data && (item.content = data.content === null ? null : `${data.content}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"rank" in data && (item.rank = data.rank === null ? null : data.rank);
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);

			return item;
		}

		static async toModel(viewModel: ItemContextFragmentViewModel) {
			let model: ItemContextFragment;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ItemContextFragment).find(viewModel.id)
			} else {
				model = new ItemContextFragment();
			}
			
			"content" in viewModel && (model.content = viewModel.content === null ? null : `${viewModel.content}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"rank" in viewModel && (model.rank = viewModel.rank === null ? null : viewModel.rank);
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);

			return model;
		}
	},
	[LawHouseSessionSummaryModel.name]: class ComposedLawHouseSessionSummaryModel extends LawHouseSessionSummaryModel {
		async map() {
			return {
				scope: new DistrictViewModel(await BaseServer.unwrap(this.$$model.scope)),
				ended: this.$$model.ended,
				id: this.$$model.id,
				started: this.$$model.started
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get scope() {
					return ViewModel.mappings[DistrictViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "scope-LawHouseSessionSummaryModel"]
					);
				},
				ended: true,
				id: true,
				started: true
			};
		};

		static toViewModel(data) {
			const item = new LawHouseSessionSummaryModel(null);
			"scope" in data && (item.scope = data.scope && ViewModel.mappings[DistrictViewModel.name].toViewModel(data.scope));
			"ended" in data && (item.ended = data.ended === null ? null : new Date(data.ended));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"started" in data && (item.started = data.started === null ? null : new Date(data.started));

			return item;
		}

		static async toModel(viewModel: LawHouseSessionSummaryModel) {
			let model: LawHouseSession;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(LawHouseSession).find(viewModel.id)
			} else {
				model = new LawHouseSession();
			}
			
			"scope" in viewModel && (model.scope.id = viewModel.scope ? viewModel.scope.id : null);
			"ended" in viewModel && (model.ended = viewModel.ended === null ? null : new Date(viewModel.ended));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"started" in viewModel && (model.started = viewModel.started === null ? null : new Date(viewModel.started));

			return model;
		}
	},
	[LawHouseSessionaryViewModel.name]: class ComposedLawHouseSessionaryViewModel extends LawHouseSessionaryViewModel {
		async map() {
			return {
				resident: new ResidentSummaryModel(await BaseServer.unwrap(this.$$model.resident)),
				id: this.$$model.id
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get resident() {
					return ViewModel.mappings[ResidentSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "resident-LawHouseSessionaryViewModel"]
					);
				},
				id: true
			};
		};

		static toViewModel(data) {
			const item = new LawHouseSessionaryViewModel(null);
			"resident" in data && (item.resident = data.resident && ViewModel.mappings[ResidentSummaryModel.name].toViewModel(data.resident));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);

			return item;
		}

		static async toModel(viewModel: LawHouseSessionaryViewModel) {
			let model: LawHouseSessionary;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(LawHouseSessionary).find(viewModel.id)
			} else {
				model = new LawHouseSessionary();
			}
			
			"resident" in viewModel && (model.resident.id = viewModel.resident ? viewModel.resident.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);

			return model;
		}
	},
	[LawHouseSessionProtocolViewModel.name]: class ComposedLawHouseSessionProtocolViewModel extends LawHouseSessionProtocolViewModel {
		async map() {
			return {
				person: new ResidentSummaryModel(await BaseServer.unwrap(this.$$model.person)),
				id: this.$$model.id,
				message: this.$$model.message,
				said: this.$$model.said
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get person() {
					return ViewModel.mappings[ResidentSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "person-LawHouseSessionProtocolViewModel"]
					);
				},
				id: true,
				message: true,
				said: true
			};
		};

		static toViewModel(data) {
			const item = new LawHouseSessionProtocolViewModel(null);
			"person" in data && (item.person = data.person && ViewModel.mappings[ResidentSummaryModel.name].toViewModel(data.person));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"message" in data && (item.message = data.message === null ? null : `${data.message}`);
			"said" in data && (item.said = data.said === null ? null : new Date(data.said));

			return item;
		}

		static async toModel(viewModel: LawHouseSessionProtocolViewModel) {
			let model: LawHouseSessionProtocol;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(LawHouseSessionProtocol).find(viewModel.id)
			} else {
				model = new LawHouseSessionProtocol();
			}
			
			"person" in viewModel && (model.person.id = viewModel.person ? viewModel.person.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"message" in viewModel && (model.message = viewModel.message === null ? null : `${viewModel.message}`);
			"said" in viewModel && (model.said = viewModel.said === null ? null : new Date(viewModel.said));

			return model;
		}
	},
	[LegalEntityViewModel.name]: class ComposedLegalEntityViewModel extends LegalEntityViewModel {
		async map() {
			return {
				borough: new BoroughSummaryModel(await BaseServer.unwrap(this.$$model.borough)),
				company: new CompanySummaryModel(await BaseServer.unwrap(this.$$model.company)),
				resident: new ResidentSummaryModel(await BaseServer.unwrap(this.$$model.resident)),
				id: this.$$model.id,
				referenceCount: this.$$model.referenceCount,
				state: this.$$model.state
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get borough() {
					return ViewModel.mappings[BoroughSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "borough-LegalEntityViewModel"]
					);
				},
				get company() {
					return ViewModel.mappings[CompanySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "company-LegalEntityViewModel"]
					);
				},
				get resident() {
					return ViewModel.mappings[ResidentSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "resident-LegalEntityViewModel"]
					);
				},
				id: true,
				referenceCount: true,
				state: true
			};
		};

		static toViewModel(data) {
			const item = new LegalEntityViewModel(null);
			"borough" in data && (item.borough = data.borough && ViewModel.mappings[BoroughSummaryModel.name].toViewModel(data.borough));
			"company" in data && (item.company = data.company && ViewModel.mappings[CompanySummaryModel.name].toViewModel(data.company));
			"resident" in data && (item.resident = data.resident && ViewModel.mappings[ResidentSummaryModel.name].toViewModel(data.resident));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"referenceCount" in data && (item.referenceCount = data.referenceCount === null ? null : +data.referenceCount);
			"state" in data && (item.state = !!data.state);

			return item;
		}

		static async toModel(viewModel: LegalEntityViewModel) {
			let model: LegalEntity;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(LegalEntity).find(viewModel.id)
			} else {
				model = new LegalEntity();
			}
			
			"borough" in viewModel && (model.borough.id = viewModel.borough ? viewModel.borough.id : null);
			"company" in viewModel && (model.company.id = viewModel.company ? viewModel.company.id : null);
			"resident" in viewModel && (model.resident.id = viewModel.resident ? viewModel.resident.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"referenceCount" in viewModel && (model.referenceCount = viewModel.referenceCount === null ? null : +viewModel.referenceCount);
			"state" in viewModel && (model.state = !!viewModel.state);

			return model;
		}
	},
	[ResidentAssessmentParameterDistributionViewModel.name]: class ComposedResidentAssessmentParameterDistributionViewModel extends ResidentAssessmentParameterDistributionViewModel {
		async map() {
			return {
				assessmentCount: this.$$model.assessmentCount,
				id: this.$$model.id,
				prompt: this.$$model.prompt,
				high: this.$$model.high,
				ranges: this.$$model.ranges,
				low: this.$$model.low
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				assessmentCount: true,
				id: true,
				prompt: true,
				high: true,
				ranges: true,
				low: true
			};
		};

		static toViewModel(data) {
			const item = new ResidentAssessmentParameterDistributionViewModel(null);
			"assessmentCount" in data && (item.assessmentCount = data.assessmentCount === null ? null : +data.assessmentCount);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"prompt" in data && (item.prompt = data.prompt === null ? null : `${data.prompt}`);
			"high" in data && (item.high = data.high === null ? null : `${data.high}`);
			"ranges" in data && (item.ranges = data.ranges === null ? null : `${data.ranges}`);
			"low" in data && (item.low = data.low === null ? null : `${data.low}`);

			return item;
		}

		static async toModel(viewModel: ResidentAssessmentParameterDistributionViewModel) {
			let model: ResidentAssessmentParameterDistributionView;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ResidentAssessmentParameterDistributionView).find(viewModel.id)
			} else {
				model = new ResidentAssessmentParameterDistributionView();
			}
			
			"assessmentCount" in viewModel && (model.assessmentCount = viewModel.assessmentCount === null ? null : +viewModel.assessmentCount);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"prompt" in viewModel && (model.prompt = viewModel.prompt === null ? null : `${viewModel.prompt}`);
			"high" in viewModel && (model.high = viewModel.high === null ? null : `${viewModel.high}`);
			"ranges" in viewModel && (model.ranges = viewModel.ranges === null ? null : `${viewModel.ranges}`);
			"low" in viewModel && (model.low = viewModel.low === null ? null : `${viewModel.low}`);

			return model;
		}
	},
	[NameFrequencyViewModel.name]: class ComposedNameFrequencyViewModel extends NameFrequencyViewModel {
		async map() {
			return {
				name: this.$$model.name,
				count: this.$$model.count
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				name: true,
				count: true
			};
		};

		static toViewModel(data) {
			const item = new NameFrequencyViewModel(null);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"count" in data && (item.count = data.count === null ? null : +data.count);

			return item;
		}

		static async toModel(viewModel: NameFrequencyViewModel) {
			const model = new NameFrequency();
			
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"count" in viewModel && (model.count = viewModel.count === null ? null : +viewModel.count);

			return model;
		}
	},
	[ResidentSummaryModel.name]: class ComposedResidentSummaryModel extends ResidentSummaryModel {
		async map() {
			return {
				birthday: this.$$model.birthday,
				familyName: this.$$model.familyName,
				givenName: this.$$model.givenName,
				id: this.$$model.id,
				tag: this.$$model.tag
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				birthday: true,
				familyName: true,
				givenName: true,
				id: true,
				tag: true
			};
		};

		static toViewModel(data) {
			const item = new ResidentSummaryModel(null);
			"birthday" in data && (item.birthday = data.birthday === null ? null : new Date(data.birthday));
			"familyName" in data && (item.familyName = data.familyName === null ? null : `${data.familyName}`);
			"givenName" in data && (item.givenName = data.givenName === null ? null : `${data.givenName}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);

			return item;
		}

		static async toModel(viewModel: ResidentSummaryModel) {
			let model: Resident;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Resident).find(viewModel.id)
			} else {
				model = new Resident();
			}
			
			"birthday" in viewModel && (model.birthday = viewModel.birthday === null ? null : new Date(viewModel.birthday));
			"familyName" in viewModel && (model.familyName = viewModel.familyName === null ? null : `${viewModel.familyName}`);
			"givenName" in viewModel && (model.givenName = viewModel.givenName === null ? null : `${viewModel.givenName}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);

			return model;
		}
	},
	[ResidentViewModel.name]: class ComposedResidentViewModel extends ResidentViewModel {
		async map() {
			return {
				mainTenancy: new TenancyViewModel(await BaseServer.unwrap(this.$$model.mainTenancy)),
				assessments: (await this.$$model.assessments.includeTree(ViewModel.mappings[ResidentAssessmentViewModel.name].items).toArray()).map(item => new ResidentAssessmentViewModel(item)),
				workContracts: (await this.$$model.workContracts.includeTree(ViewModel.mappings[WorkContractEmploymentModel.name].items).toArray()).map(item => new WorkContractEmploymentModel(item)),
				biography: this.$$model.biography,
				birthday: this.$$model.birthday,
				compassEconomic: this.$$model.compassEconomic,
				compassSocial: this.$$model.compassSocial,
				familyName: this.$$model.familyName,
				givenName: this.$$model.givenName,
				id: this.$$model.id,
				tag: this.$$model.tag
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get mainTenancy() {
					return ViewModel.mappings[TenancyViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "mainTenancy-ResidentViewModel"]
					);
				},
				get assessments() {
					return ViewModel.mappings[ResidentAssessmentViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "assessments-ResidentViewModel"]
					);
				},
				get workContracts() {
					return ViewModel.mappings[WorkContractEmploymentModel.name].getPrefetchingProperties(
						level,
						[...parents, "workContracts-ResidentViewModel"]
					);
				},
				biography: true,
				birthday: true,
				compassEconomic: true,
				compassSocial: true,
				familyName: true,
				givenName: true,
				id: true,
				tag: true
			};
		};

		static toViewModel(data) {
			const item = new ResidentViewModel(null);
			"mainTenancy" in data && (item.mainTenancy = data.mainTenancy && ViewModel.mappings[TenancyViewModel.name].toViewModel(data.mainTenancy));
			"assessments" in data && (item.assessments = data.assessments && [...data.assessments].map(i => ViewModel.mappings[ResidentAssessmentViewModel.name].toViewModel(i)));
			"workContracts" in data && (item.workContracts = data.workContracts && [...data.workContracts].map(i => ViewModel.mappings[WorkContractEmploymentModel.name].toViewModel(i)));
			"biography" in data && (item.biography = data.biography === null ? null : `${data.biography}`);
			"birthday" in data && (item.birthday = data.birthday === null ? null : new Date(data.birthday));
			"compassEconomic" in data && (item.compassEconomic = data.compassEconomic === null ? null : +data.compassEconomic);
			"compassSocial" in data && (item.compassSocial = data.compassSocial === null ? null : +data.compassSocial);
			"familyName" in data && (item.familyName = data.familyName === null ? null : `${data.familyName}`);
			"givenName" in data && (item.givenName = data.givenName === null ? null : `${data.givenName}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);

			return item;
		}

		static async toModel(viewModel: ResidentViewModel) {
			let model: Resident;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Resident).find(viewModel.id)
			} else {
				model = new Resident();
			}
			
			"mainTenancy" in viewModel && (model.mainTenancy.id = viewModel.mainTenancy ? viewModel.mainTenancy.id : null);
			"assessments" in viewModel && (null);
			"workContracts" in viewModel && (null);
			"biography" in viewModel && (model.biography = viewModel.biography === null ? null : `${viewModel.biography}`);
			"birthday" in viewModel && (model.birthday = viewModel.birthday === null ? null : new Date(viewModel.birthday));
			"compassEconomic" in viewModel && (model.compassEconomic = viewModel.compassEconomic === null ? null : +viewModel.compassEconomic);
			"compassSocial" in viewModel && (model.compassSocial = viewModel.compassSocial === null ? null : +viewModel.compassSocial);
			"familyName" in viewModel && (model.familyName = viewModel.familyName === null ? null : `${viewModel.familyName}`);
			"givenName" in viewModel && (model.givenName = viewModel.givenName === null ? null : `${viewModel.givenName}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);

			return model;
		}
	},
	[ResidentAssessmentViewModel.name]: class ComposedResidentAssessmentViewModel extends ResidentAssessmentViewModel {
		async map() {
			return {
				parameter: new ResidentAssessmentParameterViewModel(await BaseServer.unwrap(this.$$model.parameter)),
				confidence: this.$$model.confidence,
				id: this.$$model.id,
				value: this.$$model.value
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get parameter() {
					return ViewModel.mappings[ResidentAssessmentParameterViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "parameter-ResidentAssessmentViewModel"]
					);
				},
				confidence: true,
				id: true,
				value: true
			};
		};

		static toViewModel(data) {
			const item = new ResidentAssessmentViewModel(null);
			"parameter" in data && (item.parameter = data.parameter && ViewModel.mappings[ResidentAssessmentParameterViewModel.name].toViewModel(data.parameter));
			"confidence" in data && (item.confidence = data.confidence === null ? null : +data.confidence);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"value" in data && (item.value = data.value === null ? null : +data.value);

			return item;
		}

		static async toModel(viewModel: ResidentAssessmentViewModel) {
			let model: ResidentAssessment;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ResidentAssessment).find(viewModel.id)
			} else {
				model = new ResidentAssessment();
			}
			
			"parameter" in viewModel && (model.parameter.id = viewModel.parameter ? viewModel.parameter.id : null);
			"confidence" in viewModel && (model.confidence = viewModel.confidence === null ? null : +viewModel.confidence);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"value" in viewModel && (model.value = viewModel.value === null ? null : +viewModel.value);

			return model;
		}
	},
	[ResidentAssessmentParameterViewModel.name]: class ComposedResidentAssessmentParameterViewModel extends ResidentAssessmentParameterViewModel {
		async map() {
			return {
				high: this.$$model.high,
				id: this.$$model.id,
				low: this.$$model.low,
				name: this.$$model.name,
				prompt: this.$$model.prompt
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				high: true,
				id: true,
				low: true,
				name: true,
				prompt: true
			};
		};

		static toViewModel(data) {
			const item = new ResidentAssessmentParameterViewModel(null);
			"high" in data && (item.high = data.high === null ? null : `${data.high}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"low" in data && (item.low = data.low === null ? null : `${data.low}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"prompt" in data && (item.prompt = data.prompt === null ? null : `${data.prompt}`);

			return item;
		}

		static async toModel(viewModel: ResidentAssessmentParameterViewModel) {
			let model: ResidentAssessmentParameter;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ResidentAssessmentParameter).find(viewModel.id)
			} else {
				model = new ResidentAssessmentParameter();
			}
			
			"high" in viewModel && (model.high = viewModel.high === null ? null : `${viewModel.high}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"low" in viewModel && (model.low = viewModel.low === null ? null : `${viewModel.low}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"prompt" in viewModel && (model.prompt = viewModel.prompt === null ? null : `${viewModel.prompt}`);

			return model;
		}
	},
	[ResidentAssessmentMatchViewModel.name]: class ComposedResidentAssessmentMatchViewModel extends ResidentAssessmentMatchViewModel {
		async map() {
			return {
				sourceResidentId: this.$$model.sourceResidentId,
				targetResidentId: this.$$model.targetResidentId,
				sharedParameters: this.$$model.sharedParameters,
				distance: this.$$model.distance,
				targetResidentFamilyName: this.$$model.targetResidentFamilyName,
				targetResidentTag: this.$$model.targetResidentTag,
				targetResidentGivenName: this.$$model.targetResidentGivenName,
				sourceResidentTag: this.$$model.sourceResidentTag,
				sourceResidentGivenName: this.$$model.sourceResidentGivenName,
				sourceResidentFamilyName: this.$$model.sourceResidentFamilyName
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				sourceResidentId: true,
				targetResidentId: true,
				sharedParameters: true,
				distance: true,
				targetResidentFamilyName: true,
				targetResidentTag: true,
				targetResidentGivenName: true,
				sourceResidentTag: true,
				sourceResidentGivenName: true,
				sourceResidentFamilyName: true
			};
		};

		static toViewModel(data) {
			const item = new ResidentAssessmentMatchViewModel(null);
			"sourceResidentId" in data && (item.sourceResidentId = data.sourceResidentId === null ? null : `${data.sourceResidentId}`);
			"targetResidentId" in data && (item.targetResidentId = data.targetResidentId === null ? null : `${data.targetResidentId}`);
			"sharedParameters" in data && (item.sharedParameters = data.sharedParameters === null ? null : +data.sharedParameters);
			"distance" in data && (item.distance = data.distance === null ? null : +data.distance);
			"targetResidentFamilyName" in data && (item.targetResidentFamilyName = data.targetResidentFamilyName === null ? null : `${data.targetResidentFamilyName}`);
			"targetResidentTag" in data && (item.targetResidentTag = data.targetResidentTag === null ? null : `${data.targetResidentTag}`);
			"targetResidentGivenName" in data && (item.targetResidentGivenName = data.targetResidentGivenName === null ? null : `${data.targetResidentGivenName}`);
			"sourceResidentTag" in data && (item.sourceResidentTag = data.sourceResidentTag === null ? null : `${data.sourceResidentTag}`);
			"sourceResidentGivenName" in data && (item.sourceResidentGivenName = data.sourceResidentGivenName === null ? null : `${data.sourceResidentGivenName}`);
			"sourceResidentFamilyName" in data && (item.sourceResidentFamilyName = data.sourceResidentFamilyName === null ? null : `${data.sourceResidentFamilyName}`);

			return item;
		}

		static async toModel(viewModel: ResidentAssessmentMatchViewModel) {
			const model = new ResidentAssessmentMatchView();
			
			"sourceResidentId" in viewModel && (model.sourceResidentId = viewModel.sourceResidentId === null ? null : `${viewModel.sourceResidentId}`);
			"targetResidentId" in viewModel && (model.targetResidentId = viewModel.targetResidentId === null ? null : `${viewModel.targetResidentId}`);
			"sharedParameters" in viewModel && (model.sharedParameters = viewModel.sharedParameters === null ? null : +viewModel.sharedParameters);
			"distance" in viewModel && (model.distance = viewModel.distance === null ? null : +viewModel.distance);
			"targetResidentFamilyName" in viewModel && (model.targetResidentFamilyName = viewModel.targetResidentFamilyName === null ? null : `${viewModel.targetResidentFamilyName}`);
			"targetResidentTag" in viewModel && (model.targetResidentTag = viewModel.targetResidentTag === null ? null : `${viewModel.targetResidentTag}`);
			"targetResidentGivenName" in viewModel && (model.targetResidentGivenName = viewModel.targetResidentGivenName === null ? null : `${viewModel.targetResidentGivenName}`);
			"sourceResidentTag" in viewModel && (model.sourceResidentTag = viewModel.sourceResidentTag === null ? null : `${viewModel.sourceResidentTag}`);
			"sourceResidentGivenName" in viewModel && (model.sourceResidentGivenName = viewModel.sourceResidentGivenName === null ? null : `${viewModel.sourceResidentGivenName}`);
			"sourceResidentFamilyName" in viewModel && (model.sourceResidentFamilyName = viewModel.sourceResidentFamilyName === null ? null : `${viewModel.sourceResidentFamilyName}`);

			return model;
		}
	},
	[ResidentRelationViewModel.name]: class ComposedResidentRelationViewModel extends ResidentRelationViewModel {
		async map() {
			return {
				initiator: new ResidentSummaryModel(await BaseServer.unwrap(this.$$model.initiator)),
				peer: new ResidentSummaryModel(await BaseServer.unwrap(this.$$model.peer)),
				bonded: this.$$model.bonded,
				conflict: this.$$model.conflict,
				connection: this.$$model.connection,
				ended: this.$$model.ended,
				id: this.$$model.id,
				purpose: this.$$model.purpose
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get initiator() {
					return ViewModel.mappings[ResidentSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "initiator-ResidentRelationViewModel"]
					);
				},
				get peer() {
					return ViewModel.mappings[ResidentSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "peer-ResidentRelationViewModel"]
					);
				},
				bonded: true,
				conflict: true,
				connection: true,
				ended: true,
				id: true,
				purpose: true
			};
		};

		static toViewModel(data) {
			const item = new ResidentRelationViewModel(null);
			"initiator" in data && (item.initiator = data.initiator && ViewModel.mappings[ResidentSummaryModel.name].toViewModel(data.initiator));
			"peer" in data && (item.peer = data.peer && ViewModel.mappings[ResidentSummaryModel.name].toViewModel(data.peer));
			"bonded" in data && (item.bonded = data.bonded === null ? null : new Date(data.bonded));
			"conflict" in data && (item.conflict = data.conflict === null ? null : `${data.conflict}`);
			"connection" in data && (item.connection = data.connection === null ? null : `${data.connection}`);
			"ended" in data && (item.ended = data.ended === null ? null : new Date(data.ended));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"purpose" in data && (item.purpose = data.purpose === null ? null : `${data.purpose}`);

			return item;
		}

		static async toModel(viewModel: ResidentRelationViewModel) {
			let model: ResidentRelationship;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ResidentRelationship).find(viewModel.id)
			} else {
				model = new ResidentRelationship();
			}
			
			"initiator" in viewModel && (model.initiator.id = viewModel.initiator ? viewModel.initiator.id : null);
			"peer" in viewModel && (model.peer.id = viewModel.peer ? viewModel.peer.id : null);
			"bonded" in viewModel && (model.bonded = viewModel.bonded === null ? null : new Date(viewModel.bonded));
			"conflict" in viewModel && (model.conflict = viewModel.conflict === null ? null : `${viewModel.conflict}`);
			"connection" in viewModel && (model.connection = viewModel.connection === null ? null : `${viewModel.connection}`);
			"ended" in viewModel && (model.ended = viewModel.ended === null ? null : new Date(viewModel.ended));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"purpose" in viewModel && (model.purpose = viewModel.purpose === null ? null : `${viewModel.purpose}`);

			return model;
		}
	},
	[DwellingViewModel.name]: class ComposedDwellingViewModel extends DwellingViewModel {
		async map() {
			return {
				property: new PropertySummaryModel(await BaseServer.unwrap(this.$$model.property)),
				id: this.$$model.id
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get property() {
					return ViewModel.mappings[PropertySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "property-DwellingViewModel"]
					);
				},
				id: true
			};
		};

		static toViewModel(data) {
			const item = new DwellingViewModel(null);
			"property" in data && (item.property = data.property && ViewModel.mappings[PropertySummaryModel.name].toViewModel(data.property));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);

			return item;
		}

		static async toModel(viewModel: DwellingViewModel) {
			let model: Dwelling;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Dwelling).find(viewModel.id)
			} else {
				model = new Dwelling();
			}
			
			"property" in viewModel && (model.property.id = viewModel.property ? viewModel.property.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);

			return model;
		}
	},
	[TenancyViewModel.name]: class ComposedTenancyViewModel extends TenancyViewModel {
		async map() {
			return {
				dwelling: new DwellingViewModel(await BaseServer.unwrap(this.$$model.dwelling)),
				end: this.$$model.end,
				id: this.$$model.id,
				start: this.$$model.start
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get dwelling() {
					return ViewModel.mappings[DwellingViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "dwelling-TenancyViewModel"]
					);
				},
				end: true,
				id: true,
				start: true
			};
		};

		static toViewModel(data) {
			const item = new TenancyViewModel(null);
			"dwelling" in data && (item.dwelling = data.dwelling && ViewModel.mappings[DwellingViewModel.name].toViewModel(data.dwelling));
			"end" in data && (item.end = data.end === null ? null : new Date(data.end));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"start" in data && (item.start = data.start === null ? null : new Date(data.start));

			return item;
		}

		static async toModel(viewModel: TenancyViewModel) {
			let model: Tenancy;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Tenancy).find(viewModel.id)
			} else {
				model = new Tenancy();
			}
			
			"dwelling" in viewModel && (model.dwelling.id = viewModel.dwelling ? viewModel.dwelling.id : null);
			"end" in viewModel && (model.end = viewModel.end === null ? null : new Date(viewModel.end));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"start" in viewModel && (model.start = viewModel.start === null ? null : new Date(viewModel.start));

			return model;
		}
	},
	[ResidentEventViewModel.name]: class ComposedResidentEventViewModel extends ResidentEventViewModel {
		async map() {
			return {
				id: this.$$model.id,
				timestamp: this.$$model.timestamp,
				action: this.$$model.action,
				detail: this.$$model.detail
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				timestamp: true,
				action: true,
				detail: true
			};
		};

		static toViewModel(data) {
			const item = new ResidentEventViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"timestamp" in data && (item.timestamp = data.timestamp === null ? null : new Date(data.timestamp));
			"action" in data && (item.action = data.action === null ? null : `${data.action}`);
			"detail" in data && (item.detail = data.detail === null ? null : `${data.detail}`);

			return item;
		}

		static async toModel(viewModel: ResidentEventViewModel) {
			let model: ResidentEventView;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ResidentEventView).find(viewModel.id)
			} else {
				model = new ResidentEventView();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"timestamp" in viewModel && (model.timestamp = viewModel.timestamp === null ? null : new Date(viewModel.timestamp));
			"action" in viewModel && (model.action = viewModel.action === null ? null : `${viewModel.action}`);
			"detail" in viewModel && (model.detail = viewModel.detail === null ? null : `${viewModel.detail}`);

			return model;
		}
	},
	[ResidentTickerModel.name]: class ComposedResidentTickerModel extends ResidentTickerModel {
		async map() {
			return {
				id: this.$$model.id,
				timestamp: this.$$model.timestamp,
				primaryResidentId: this.$$model.primaryResidentId,
				action: this.$$model.action
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				timestamp: true,
				primaryResidentId: true,
				action: true
			};
		};

		static toViewModel(data) {
			const item = new ResidentTickerModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"timestamp" in data && (item.timestamp = data.timestamp === null ? null : new Date(data.timestamp));
			"primaryResidentId" in data && (item.primaryResidentId = data.primaryResidentId === null ? null : `${data.primaryResidentId}`);
			"action" in data && (item.action = data.action === null ? null : `${data.action}`);

			return item;
		}

		static async toModel(viewModel: ResidentTickerModel) {
			let model: ResidentEventView;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ResidentEventView).find(viewModel.id)
			} else {
				model = new ResidentEventView();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"timestamp" in viewModel && (model.timestamp = viewModel.timestamp === null ? null : new Date(viewModel.timestamp));
			"primaryResidentId" in viewModel && (model.primaryResidentId = viewModel.primaryResidentId === null ? null : `${viewModel.primaryResidentId}`);
			"action" in viewModel && (model.action = viewModel.action === null ? null : `${viewModel.action}`);

			return model;
		}
	},
	[AskViewModel.name]: class ComposedAskViewModel extends AskViewModel {
		async map() {
			return {
				id: this.$$model.id,
				posted: this.$$model.posted,
				price: this.$$model.price,
				quantity: this.$$model.quantity
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				posted: true,
				price: true,
				quantity: true
			};
		};

		static toViewModel(data) {
			const item = new AskViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"posted" in data && (item.posted = data.posted === null ? null : new Date(data.posted));
			"price" in data && (item.price = data.price === null ? null : +data.price);
			"quantity" in data && (item.quantity = data.quantity === null ? null : +data.quantity);

			return item;
		}

		static async toModel(viewModel: AskViewModel) {
			let model: TradeAsk;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TradeAsk).find(viewModel.id)
			} else {
				model = new TradeAsk();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"posted" in viewModel && (model.posted = viewModel.posted === null ? null : new Date(viewModel.posted));
			"price" in viewModel && (model.price = viewModel.price === null ? null : +viewModel.price);
			"quantity" in viewModel && (model.quantity = viewModel.quantity === null ? null : +viewModel.quantity);

			return model;
		}
	},
	[BidViewModel.name]: class ComposedBidViewModel extends BidViewModel {
		async map() {
			return {
				id: this.$$model.id,
				posted: this.$$model.posted,
				price: this.$$model.price,
				quantity: this.$$model.quantity
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				posted: true,
				price: true,
				quantity: true
			};
		};

		static toViewModel(data) {
			const item = new BidViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"posted" in data && (item.posted = data.posted === null ? null : new Date(data.posted));
			"price" in data && (item.price = data.price === null ? null : +data.price);
			"quantity" in data && (item.quantity = data.quantity === null ? null : +data.quantity);

			return item;
		}

		static async toModel(viewModel: BidViewModel) {
			let model: TradeBid;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TradeBid).find(viewModel.id)
			} else {
				model = new TradeBid();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"posted" in viewModel && (model.posted = viewModel.posted === null ? null : new Date(viewModel.posted));
			"price" in viewModel && (model.price = viewModel.price === null ? null : +viewModel.price);
			"quantity" in viewModel && (model.quantity = viewModel.quantity === null ? null : +viewModel.quantity);

			return model;
		}
	},
	[CommoditySummaryModel.name]: class ComposedCommoditySummaryModel extends CommoditySummaryModel {
		async map() {
			return {
				tradingUnit: new TradingUnitViewModel(await BaseServer.unwrap(this.$$model.tradingUnit)),
				iconId: this.$$model.iconId,
				id: this.$$model.id,
				name: this.$$model.name,
				symbol: this.$$model.symbol,
				tag: this.$$model.tag
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get tradingUnit() {
					return ViewModel.mappings[TradingUnitViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "tradingUnit-CommoditySummaryModel"]
					);
				},
				iconId: true,
				id: true,
				name: true,
				symbol: true,
				tag: true
			};
		};

		static toViewModel(data) {
			const item = new CommoditySummaryModel(null);
			"tradingUnit" in data && (item.tradingUnit = data.tradingUnit && ViewModel.mappings[TradingUnitViewModel.name].toViewModel(data.tradingUnit));
			"iconId" in data && (item.iconId = data.iconId === null ? null : `${data.iconId}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"symbol" in data && (item.symbol = data.symbol === null ? null : `${data.symbol}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);

			return item;
		}

		static async toModel(viewModel: CommoditySummaryModel) {
			let model: Commodity;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Commodity).find(viewModel.id)
			} else {
				model = new Commodity();
			}
			
			"tradingUnit" in viewModel && (model.tradingUnit.id = viewModel.tradingUnit ? viewModel.tradingUnit.id : null);
			"iconId" in viewModel && (model.iconId = viewModel.iconId === null ? null : `${viewModel.iconId}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"symbol" in viewModel && (model.symbol = viewModel.symbol === null ? null : `${viewModel.symbol}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);

			return model;
		}
	},
	[CommodityCategorySummaryModel.name]: class ComposedCommodityCategorySummaryModel extends CommodityCategorySummaryModel {
		async map() {
			return {
				id: this.$$model.id,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new CommodityCategorySummaryModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: CommodityCategorySummaryModel) {
			let model: CommodityCategory;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(CommodityCategory).find(viewModel.id)
			} else {
				model = new CommodityCategory();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[StockSeedRuleViewModel.name]: class ComposedStockSeedRuleViewModel extends StockSeedRuleViewModel {
		async map() {
			return {
				parameter: new ResidentAssessmentParameterViewModel(await BaseServer.unwrap(this.$$model.parameter)),
				id: this.$$model.id,
				operation: this.$$model.operation,
				parameterMaximum: this.$$model.parameterMaximum,
				parameterMinimum: this.$$model.parameterMinimum,
				property: this.$$model.property,
				valueMaximum: this.$$model.valueMaximum,
				valueMinimum: this.$$model.valueMinimum
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get parameter() {
					return ViewModel.mappings[ResidentAssessmentParameterViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "parameter-StockSeedRuleViewModel"]
					);
				},
				id: true,
				operation: true,
				parameterMaximum: true,
				parameterMinimum: true,
				property: true,
				valueMaximum: true,
				valueMinimum: true
			};
		};

		static toViewModel(data) {
			const item = new StockSeedRuleViewModel(null);
			"parameter" in data && (item.parameter = data.parameter && ViewModel.mappings[ResidentAssessmentParameterViewModel.name].toViewModel(data.parameter));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"operation" in data && (item.operation = data.operation === null ? null : data.operation);
			"parameterMaximum" in data && (item.parameterMaximum = data.parameterMaximum === null ? null : +data.parameterMaximum);
			"parameterMinimum" in data && (item.parameterMinimum = data.parameterMinimum === null ? null : +data.parameterMinimum);
			"property" in data && (item.property = data.property === null ? null : data.property);
			"valueMaximum" in data && (item.valueMaximum = data.valueMaximum === null ? null : +data.valueMaximum);
			"valueMinimum" in data && (item.valueMinimum = data.valueMinimum === null ? null : +data.valueMinimum);

			return item;
		}

		static async toModel(viewModel: StockSeedRuleViewModel) {
			let model: StockSeedRule;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(StockSeedRule).find(viewModel.id)
			} else {
				model = new StockSeedRule();
			}
			
			"parameter" in viewModel && (model.parameter.id = viewModel.parameter ? viewModel.parameter.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"operation" in viewModel && (model.operation = viewModel.operation === null ? null : viewModel.operation);
			"parameterMaximum" in viewModel && (model.parameterMaximum = viewModel.parameterMaximum === null ? null : +viewModel.parameterMaximum);
			"parameterMinimum" in viewModel && (model.parameterMinimum = viewModel.parameterMinimum === null ? null : +viewModel.parameterMinimum);
			"property" in viewModel && (model.property = viewModel.property === null ? null : viewModel.property);
			"valueMaximum" in viewModel && (model.valueMaximum = viewModel.valueMaximum === null ? null : +viewModel.valueMaximum);
			"valueMinimum" in viewModel && (model.valueMinimum = viewModel.valueMinimum === null ? null : +viewModel.valueMinimum);

			return model;
		}
	},
	[MarketCycleSummaryModel.name]: class ComposedMarketCycleSummaryModel extends MarketCycleSummaryModel {
		async map() {
			return {
				closed: this.$$model.closed,
				id: this.$$model.id,
				opened: this.$$model.opened,
				riskAppetite: this.$$model.riskAppetite
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				closed: true,
				id: true,
				opened: true,
				riskAppetite: true
			};
		};

		static toViewModel(data) {
			const item = new MarketCycleSummaryModel(null);
			"closed" in data && (item.closed = data.closed === null ? null : new Date(data.closed));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"opened" in data && (item.opened = data.opened === null ? null : new Date(data.opened));
			"riskAppetite" in data && (item.riskAppetite = data.riskAppetite === null ? null : +data.riskAppetite);

			return item;
		}

		static async toModel(viewModel: MarketCycleSummaryModel) {
			let model: MarketCycle;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(MarketCycle).find(viewModel.id)
			} else {
				model = new MarketCycle();
			}
			
			"closed" in viewModel && (model.closed = viewModel.closed === null ? null : new Date(viewModel.closed));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"opened" in viewModel && (model.opened = viewModel.opened === null ? null : new Date(viewModel.opened));
			"riskAppetite" in viewModel && (model.riskAppetite = viewModel.riskAppetite === null ? null : +viewModel.riskAppetite);

			return model;
		}
	},
	[CommodityRatingViewModel.name]: class ComposedCommodityRatingViewModel extends CommodityRatingViewModel {
		async map() {
			return {
				commodity: new CommoditySummaryModel(await BaseServer.unwrap(this.$$model.commodity)),
				commercialDemand: this.$$model.commercialDemand,
				commercialStockSize: this.$$model.commercialStockSize,
				id: this.$$model.id,
				price: this.$$model.price,
				retailDemand: this.$$model.retailDemand,
				retailStockSize: this.$$model.retailStockSize
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get commodity() {
					return ViewModel.mappings[CommoditySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "commodity-CommodityRatingViewModel"]
					);
				},
				commercialDemand: true,
				commercialStockSize: true,
				id: true,
				price: true,
				retailDemand: true,
				retailStockSize: true
			};
		};

		static toViewModel(data) {
			const item = new CommodityRatingViewModel(null);
			"commodity" in data && (item.commodity = data.commodity && ViewModel.mappings[CommoditySummaryModel.name].toViewModel(data.commodity));
			"commercialDemand" in data && (item.commercialDemand = data.commercialDemand === null ? null : +data.commercialDemand);
			"commercialStockSize" in data && (item.commercialStockSize = data.commercialStockSize === null ? null : +data.commercialStockSize);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"price" in data && (item.price = data.price === null ? null : +data.price);
			"retailDemand" in data && (item.retailDemand = data.retailDemand === null ? null : +data.retailDemand);
			"retailStockSize" in data && (item.retailStockSize = data.retailStockSize === null ? null : +data.retailStockSize);

			return item;
		}

		static async toModel(viewModel: CommodityRatingViewModel) {
			let model: CommodityRating;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(CommodityRating).find(viewModel.id)
			} else {
				model = new CommodityRating();
			}
			
			"commodity" in viewModel && (model.commodity.id = viewModel.commodity ? viewModel.commodity.id : null);
			"commercialDemand" in viewModel && (model.commercialDemand = viewModel.commercialDemand === null ? null : +viewModel.commercialDemand);
			"commercialStockSize" in viewModel && (model.commercialStockSize = viewModel.commercialStockSize === null ? null : +viewModel.commercialStockSize);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"price" in viewModel && (model.price = viewModel.price === null ? null : +viewModel.price);
			"retailDemand" in viewModel && (model.retailDemand = viewModel.retailDemand === null ? null : +viewModel.retailDemand);
			"retailStockSize" in viewModel && (model.retailStockSize = viewModel.retailStockSize === null ? null : +viewModel.retailStockSize);

			return model;
		}
	},
	[CommodityRatingChartModel.name]: class ComposedCommodityRatingChartModel extends CommodityRatingChartModel {
		async map() {
			return {
				cycle: new MarketCycleChartModel(await BaseServer.unwrap(this.$$model.cycle)),
				commercialDemand: this.$$model.commercialDemand,
				commercialStockSize: this.$$model.commercialStockSize,
				id: this.$$model.id,
				price: this.$$model.price,
				retailDemand: this.$$model.retailDemand,
				retailStockSize: this.$$model.retailStockSize
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get cycle() {
					return ViewModel.mappings[MarketCycleChartModel.name].getPrefetchingProperties(
						level,
						[...parents, "cycle-CommodityRatingChartModel"]
					);
				},
				commercialDemand: true,
				commercialStockSize: true,
				id: true,
				price: true,
				retailDemand: true,
				retailStockSize: true
			};
		};

		static toViewModel(data) {
			const item = new CommodityRatingChartModel(null);
			"cycle" in data && (item.cycle = data.cycle && ViewModel.mappings[MarketCycleChartModel.name].toViewModel(data.cycle));
			"commercialDemand" in data && (item.commercialDemand = data.commercialDemand === null ? null : +data.commercialDemand);
			"commercialStockSize" in data && (item.commercialStockSize = data.commercialStockSize === null ? null : +data.commercialStockSize);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"price" in data && (item.price = data.price === null ? null : +data.price);
			"retailDemand" in data && (item.retailDemand = data.retailDemand === null ? null : +data.retailDemand);
			"retailStockSize" in data && (item.retailStockSize = data.retailStockSize === null ? null : +data.retailStockSize);

			return item;
		}

		static async toModel(viewModel: CommodityRatingChartModel) {
			let model: CommodityRating;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(CommodityRating).find(viewModel.id)
			} else {
				model = new CommodityRating();
			}
			
			"cycle" in viewModel && (model.cycle.id = viewModel.cycle ? viewModel.cycle.id : null);
			"commercialDemand" in viewModel && (model.commercialDemand = viewModel.commercialDemand === null ? null : +viewModel.commercialDemand);
			"commercialStockSize" in viewModel && (model.commercialStockSize = viewModel.commercialStockSize === null ? null : +viewModel.commercialStockSize);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"price" in viewModel && (model.price = viewModel.price === null ? null : +viewModel.price);
			"retailDemand" in viewModel && (model.retailDemand = viewModel.retailDemand === null ? null : +viewModel.retailDemand);
			"retailStockSize" in viewModel && (model.retailStockSize = viewModel.retailStockSize === null ? null : +viewModel.retailStockSize);

			return model;
		}
	},
	[MarketCycleChartModel.name]: class ComposedMarketCycleChartModel extends MarketCycleChartModel {
		async map() {
			return {
				id: this.$$model.id,
				opened: this.$$model.opened
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				opened: true
			};
		};

		static toViewModel(data) {
			const item = new MarketCycleChartModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"opened" in data && (item.opened = data.opened === null ? null : new Date(data.opened));

			return item;
		}

		static async toModel(viewModel: MarketCycleChartModel) {
			let model: MarketCycle;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(MarketCycle).find(viewModel.id)
			} else {
				model = new MarketCycle();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"opened" in viewModel && (model.opened = viewModel.opened === null ? null : new Date(viewModel.opened));

			return model;
		}
	},
	[CommoditySheetViewModel.name]: class ComposedCommoditySheetViewModel extends CommoditySheetViewModel {
		async map() {
			return {
				price: this.$$model.price,
				change: this.$$model.change,
				tag: this.$$model.tag,
				name: this.$$model.name,
				unit: this.$$model.unit
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				price: true,
				change: true,
				tag: true,
				name: true,
				unit: true
			};
		};

		static toViewModel(data) {
			const item = new CommoditySheetViewModel(null);
			"price" in data && (item.price = data.price === null ? null : +data.price);
			"change" in data && (item.change = data.change === null ? null : +data.change);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"unit" in data && (item.unit = data.unit === null ? null : `${data.unit}`);

			return item;
		}

		static async toModel(viewModel: CommoditySheetViewModel) {
			const model = new CommoditySheetView();
			
			"price" in viewModel && (model.price = viewModel.price === null ? null : +viewModel.price);
			"change" in viewModel && (model.change = viewModel.change === null ? null : +viewModel.change);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"unit" in viewModel && (model.unit = viewModel.unit === null ? null : `${viewModel.unit}`);

			return model;
		}
	},
	[StockViewModel.name]: class ComposedStockViewModel extends StockViewModel {
		async map() {
			return {
				commodity: this.$$model.commodity,
				quantity: this.$$model.quantity,
				quality: this.$$model.quality,
				source: this.$$model.source
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				commodity: true,
				quantity: true,
				quality: true,
				source: true
			};
		};

		static toViewModel(data) {
			const item = new StockViewModel(null);
			"commodity" in data && (undefined);
			"quantity" in data && (item.quantity = data.quantity === null ? null : +data.quantity);
			"quality" in data && (item.quality = data.quality === null ? null : +data.quality);
			"source" in data && (item.source = data.source === null ? null : `${data.source}`);

			return item;
		}

		static async toModel(viewModel: StockViewModel) {
			const model = new StockModel();
			
			"commodity" in viewModel && (undefined);
			"quantity" in viewModel && (model.quantity = viewModel.quantity === null ? null : +viewModel.quantity);
			"quality" in viewModel && (model.quality = viewModel.quality === null ? null : +viewModel.quality);
			"source" in viewModel && (model.source = viewModel.source === null ? null : `${viewModel.source}`);

			return model;
		}
	},
	[StockSeedViewModel.name]: class ComposedStockSeedViewModel extends StockSeedViewModel {
		async map() {
			return {
				commodity: new CommoditySummaryModel(await BaseServer.unwrap(this.$$model.commodity)),
				quantity: this.$$model.quantity,
				sourceName: this.$$model.sourceName,
				sourceQuantity: this.$$model.sourceQuantity,
				sourceReason: this.$$model.sourceReason
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get commodity() {
					return ViewModel.mappings[CommoditySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "commodity-StockSeedViewModel"]
					);
				},
				quantity: true,
				sourceName: true,
				sourceQuantity: true,
				sourceReason: true
			};
		};

		static toViewModel(data) {
			const item = new StockSeedViewModel(null);
			"commodity" in data && (item.commodity = data.commodity && ViewModel.mappings[CommoditySummaryModel.name].toViewModel(data.commodity));
			"quantity" in data && (item.quantity = data.quantity === null ? null : +data.quantity);
			"sourceName" in data && (item.sourceName = data.sourceName === null ? null : `${data.sourceName}`);
			"sourceQuantity" in data && (item.sourceQuantity = data.sourceQuantity === null ? null : `${data.sourceQuantity}`);
			"sourceReason" in data && (item.sourceReason = data.sourceReason === null ? null : `${data.sourceReason}`);

			return item;
		}

		static async toModel(viewModel: StockSeedViewModel) {
			const model = new StockSeed();
			
			"commodity" in viewModel && (model.commodity.id = viewModel.commodity ? viewModel.commodity.id : null);
			"quantity" in viewModel && (model.quantity = viewModel.quantity === null ? null : +viewModel.quantity);
			"sourceName" in viewModel && (model.sourceName = viewModel.sourceName === null ? null : `${viewModel.sourceName}`);
			"sourceQuantity" in viewModel && (model.sourceQuantity = viewModel.sourceQuantity === null ? null : `${viewModel.sourceQuantity}`);
			"sourceReason" in viewModel && (model.sourceReason = viewModel.sourceReason === null ? null : `${viewModel.sourceReason}`);

			return model;
		}
	},
	[CommoditySymbolTickerViewModel.name]: class ComposedCommoditySymbolTickerViewModel extends CommoditySymbolTickerViewModel {
		async map() {
			return {
				price: this.$$model.price,
				symbol: this.$$model.symbol,
				direction: this.$$model.direction
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				price: true,
				symbol: true,
				direction: true
			};
		};

		static toViewModel(data) {
			const item = new CommoditySymbolTickerViewModel(null);
			"price" in data && (item.price = data.price === null ? null : +data.price);
			"symbol" in data && (item.symbol = data.symbol === null ? null : `${data.symbol}`);
			"direction" in data && (item.direction = data.direction === null ? null : `${data.direction}`);

			return item;
		}

		static async toModel(viewModel: CommoditySymbolTickerViewModel) {
			const model = new CommoditySymbolTickerView();
			
			"price" in viewModel && (model.price = viewModel.price === null ? null : +viewModel.price);
			"symbol" in viewModel && (model.symbol = viewModel.symbol === null ? null : `${viewModel.symbol}`);
			"direction" in viewModel && (model.direction = viewModel.direction === null ? null : `${viewModel.direction}`);

			return model;
		}
	},
	[TradingUnitViewModel.name]: class ComposedTradingUnitViewModel extends TradingUnitViewModel {
		async map() {
			return {
				baseUnit: this.$$model.baseUnit,
				format: this.$$model.format,
				id: this.$$model.id,
				name: this.$$model.name,
				shorthands: this.$$model.shorthands,
				whole: this.$$model.whole
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				baseUnit: true,
				format: true,
				id: true,
				name: true,
				shorthands: true,
				whole: true
			};
		};

		static toViewModel(data) {
			const item = new TradingUnitViewModel(null);
			"baseUnit" in data && (item.baseUnit = data.baseUnit === null ? null : `${data.baseUnit}`);
			"format" in data && (item.format = data.format === null ? null : `${data.format}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"shorthands" in data && (item.shorthands = data.shorthands === null ? null : `${data.shorthands}`);
			"whole" in data && (item.whole = !!data.whole);

			return item;
		}

		static async toModel(viewModel: TradingUnitViewModel) {
			let model: CommodityTradingUnit;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(CommodityTradingUnit).find(viewModel.id)
			} else {
				model = new CommodityTradingUnit();
			}
			
			"baseUnit" in viewModel && (model.baseUnit = viewModel.baseUnit === null ? null : `${viewModel.baseUnit}`);
			"format" in viewModel && (model.format = viewModel.format === null ? null : `${viewModel.format}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"shorthands" in viewModel && (model.shorthands = viewModel.shorthands === null ? null : `${viewModel.shorthands}`);
			"whole" in viewModel && (model.whole = !!viewModel.whole);

			return model;
		}
	},
	[MetricTagViewModel.name]: class ComposedMetricTagViewModel extends MetricTagViewModel {
		async map() {
			return {
				id: this.$$model.id,
				tag: this.$$model.tag
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				tag: true
			};
		};

		static toViewModel(data) {
			const item = new MetricTagViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);

			return item;
		}

		static async toModel(viewModel: MetricTagViewModel) {
			let model: Metric;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Metric).find(viewModel.id)
			} else {
				model = new Metric();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);

			return model;
		}
	},
	[MetricValueViewModel.name]: class ComposedMetricValueViewModel extends MetricValueViewModel {
		async map() {
			return {
				elapsed: this.$$model.elapsed,
				formatted: this.$$model.formatted,
				id: this.$$model.id,
				updated: this.$$model.updated,
				value: this.$$model.value
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				elapsed: true,
				formatted: true,
				id: true,
				updated: true,
				value: true
			};
		};

		static toViewModel(data) {
			const item = new MetricValueViewModel(null);
			"elapsed" in data && (item.elapsed = data.elapsed === null ? null : +data.elapsed);
			"formatted" in data && (item.formatted = data.formatted === null ? null : `${data.formatted}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"updated" in data && (item.updated = data.updated === null ? null : new Date(data.updated));
			"value" in data && (item.value = data.value === null ? null : +data.value);

			return item;
		}

		static async toModel(viewModel: MetricValueViewModel) {
			let model: MetricValue;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(MetricValue).find(viewModel.id)
			} else {
				model = new MetricValue();
			}
			
			"elapsed" in viewModel && (model.elapsed = viewModel.elapsed === null ? null : +viewModel.elapsed);
			"formatted" in viewModel && (model.formatted = viewModel.formatted === null ? null : `${viewModel.formatted}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"updated" in viewModel && (model.updated = viewModel.updated === null ? null : new Date(viewModel.updated));
			"value" in viewModel && (model.value = viewModel.value === null ? null : +viewModel.value);

			return model;
		}
	},
	[MilitaryUnitSummaryModel.name]: class ComposedMilitaryUnitSummaryModel extends MilitaryUnitSummaryModel {
		async map() {
			return {
				banner: this.$$model.banner,
				code: this.$$model.code,
				disbanded: this.$$model.disbanded,
				id: this.$$model.id,
				name: this.$$model.name,
				parentId: this.$$model.parentId
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				banner: true,
				code: true,
				disbanded: true,
				id: true,
				name: true,
				parentId: true
			};
		};

		static toViewModel(data) {
			const item = new MilitaryUnitSummaryModel(null);
			"banner" in data && (item.banner = data.banner === null ? null : `${data.banner}`);
			"code" in data && (item.code = data.code === null ? null : `${data.code}`);
			"disbanded" in data && (item.disbanded = data.disbanded === null ? null : new Date(data.disbanded));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"parentId" in data && (item.parentId = data.parentId === null ? null : `${data.parentId}`);

			return item;
		}

		static async toModel(viewModel: MilitaryUnitSummaryModel) {
			let model: MilitaryUnit;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(MilitaryUnit).find(viewModel.id)
			} else {
				model = new MilitaryUnit();
			}
			
			"banner" in viewModel && (model.banner = viewModel.banner === null ? null : `${viewModel.banner}`);
			"code" in viewModel && (model.code = viewModel.code === null ? null : `${viewModel.code}`);
			"disbanded" in viewModel && (model.disbanded = viewModel.disbanded === null ? null : new Date(viewModel.disbanded));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"parentId" in viewModel && (model.parentId = viewModel.parentId === null ? null : `${viewModel.parentId}`);

			return model;
		}
	},
	[OracleProposalSummaryModel.name]: class ComposedOracleProposalSummaryModel extends OracleProposalSummaryModel {
		async map() {
			return {
				id: this.$$model.id,
				lore: this.$$model.lore
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				lore: true
			};
		};

		static toViewModel(data) {
			const item = new OracleProposalSummaryModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"lore" in data && (item.lore = data.lore === null ? null : `${data.lore}`);

			return item;
		}

		static async toModel(viewModel: OracleProposalSummaryModel) {
			let model: OracleProposal;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(OracleProposal).find(viewModel.id)
			} else {
				model = new OracleProposal();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"lore" in viewModel && (model.lore = viewModel.lore === null ? null : `${viewModel.lore}`);

			return model;
		}
	},
	[PlanSummaryModel.name]: class ComposedPlanSummaryModel extends PlanSummaryModel {
		async map() {
			return {
				author: new LegalEntityViewModel(await BaseServer.unwrap(this.$$model.author)),
				id: this.$$model.id,
				name: this.$$model.name,
				tag: this.$$model.tag
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get author() {
					return ViewModel.mappings[LegalEntityViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "author-PlanSummaryModel"]
					);
				},
				id: true,
				name: true,
				tag: true
			};
		};

		static toViewModel(data) {
			const item = new PlanSummaryModel(null);
			"author" in data && (item.author = data.author && ViewModel.mappings[LegalEntityViewModel.name].toViewModel(data.author));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);

			return item;
		}

		static async toModel(viewModel: PlanSummaryModel) {
			let model: Plan;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Plan).find(viewModel.id)
			} else {
				model = new Plan();
			}
			
			"author" in viewModel && (model.author.id = viewModel.author ? viewModel.author.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);

			return model;
		}
	},
	[PlanShapeViewModel.name]: class ComposedPlanShapeViewModel extends PlanShapeViewModel {
		async map() {
			return {
				archived: this.$$model.archived,
				closed: this.$$model.closed,
				fill: this.$$model.fill,
				id: this.$$model.id,
				label: this.$$model.label,
				path: this.$$model.path,
				stroke: this.$$model.stroke
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				archived: true,
				closed: true,
				fill: true,
				id: true,
				label: true,
				path: true,
				stroke: true
			};
		};

		static toViewModel(data) {
			const item = new PlanShapeViewModel(null);
			"archived" in data && (item.archived = data.archived === null ? null : new Date(data.archived));
			"closed" in data && (item.closed = !!data.closed);
			"fill" in data && (item.fill = data.fill === null ? null : `${data.fill}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"label" in data && (item.label = data.label === null ? null : `${data.label}`);
			"path" in data && (item.path = data.path === null ? null : `${data.path}`);
			"stroke" in data && (item.stroke = data.stroke === null ? null : `${data.stroke}`);

			return item;
		}

		static async toModel(viewModel: PlanShapeViewModel) {
			let model: PlanShape;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(PlanShape).find(viewModel.id)
			} else {
				model = new PlanShape();
			}
			
			"archived" in viewModel && (model.archived = viewModel.archived === null ? null : new Date(viewModel.archived));
			"closed" in viewModel && (model.closed = !!viewModel.closed);
			"fill" in viewModel && (model.fill = viewModel.fill === null ? null : `${viewModel.fill}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"label" in viewModel && (model.label = viewModel.label === null ? null : `${viewModel.label}`);
			"path" in viewModel && (model.path = viewModel.path === null ? null : `${viewModel.path}`);
			"stroke" in viewModel && (model.stroke = viewModel.stroke === null ? null : `${viewModel.stroke}`);

			return model;
		}
	},
	[BuildingShapeModel.name]: class ComposedBuildingShapeModel extends BuildingShapeModel {
		async map() {
			return {
				boundary: this.$$model.boundary,
				id: this.$$model.id
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				boundary: true,
				id: true
			};
		};

		static toViewModel(data) {
			const item = new BuildingShapeModel(null);
			"boundary" in data && (item.boundary = data.boundary === null ? null : `${data.boundary}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);

			return item;
		}

		static async toModel(viewModel: BuildingShapeModel) {
			let model: Building;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Building).find(viewModel.id)
			} else {
				model = new Building();
			}
			
			"boundary" in viewModel && (model.boundary = viewModel.boundary === null ? null : `${viewModel.boundary}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);

			return model;
		}
	},
	[MilitaryFacilityViewModel.name]: class ComposedMilitaryFacilityViewModel extends MilitaryFacilityViewModel {
		async map() {
			return {
				property: new PropertySummaryModel(await BaseServer.unwrap(this.$$model.property)),
				unit: new MilitaryUnitSummaryModel(await BaseServer.unwrap(this.$$model.unit)),
				closed: this.$$model.closed,
				id: this.$$model.id,
				name: this.$$model.name,
				opened: this.$$model.opened
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get property() {
					return ViewModel.mappings[PropertySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "property-MilitaryFacilityViewModel"]
					);
				},
				get unit() {
					return ViewModel.mappings[MilitaryUnitSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "unit-MilitaryFacilityViewModel"]
					);
				},
				closed: true,
				id: true,
				name: true,
				opened: true
			};
		};

		static toViewModel(data) {
			const item = new MilitaryFacilityViewModel(null);
			"property" in data && (item.property = data.property && ViewModel.mappings[PropertySummaryModel.name].toViewModel(data.property));
			"unit" in data && (item.unit = data.unit && ViewModel.mappings[MilitaryUnitSummaryModel.name].toViewModel(data.unit));
			"closed" in data && (item.closed = data.closed === null ? null : new Date(data.closed));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"opened" in data && (item.opened = data.opened === null ? null : new Date(data.opened));

			return item;
		}

		static async toModel(viewModel: MilitaryFacilityViewModel) {
			let model: MilitaryFacility;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(MilitaryFacility).find(viewModel.id)
			} else {
				model = new MilitaryFacility();
			}
			
			"property" in viewModel && (model.property.id = viewModel.property ? viewModel.property.id : null);
			"unit" in viewModel && (model.unit.id = viewModel.unit ? viewModel.unit.id : null);
			"closed" in viewModel && (model.closed = viewModel.closed === null ? null : new Date(viewModel.closed));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"opened" in viewModel && (model.opened = viewModel.opened === null ? null : new Date(viewModel.opened));

			return model;
		}
	},
	[PlotBoundaryShapeModel.name]: class ComposedPlotBoundaryShapeModel extends PlotBoundaryShapeModel {
		async map() {
			return {
				id: this.$$model.id,
				shape: this.$$model.shape
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				shape: true
			};
		};

		static toViewModel(data) {
			const item = new PlotBoundaryShapeModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"shape" in data && (item.shape = data.shape === null ? null : `${data.shape}`);

			return item;
		}

		static async toModel(viewModel: PlotBoundaryShapeModel) {
			let model: PlotBoundary;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(PlotBoundary).find(viewModel.id)
			} else {
				model = new PlotBoundary();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"shape" in viewModel && (model.shape = viewModel.shape === null ? null : `${viewModel.shape}`);

			return model;
		}
	},
	[ArticleNewstickerModel.name]: class ComposedArticleNewstickerModel extends ArticleNewstickerModel {
		async map() {
			return {
				id: this.$$model.id,
				published: this.$$model.published,
				title: this.$$model.title
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				published: true,
				title: true
			};
		};

		static toViewModel(data) {
			const item = new ArticleNewstickerModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"published" in data && (item.published = data.published === null ? null : new Date(data.published));
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);

			return item;
		}

		static async toModel(viewModel: ArticleNewstickerModel) {
			let model: Article;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Article).find(viewModel.id)
			} else {
				model = new Article();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"published" in viewModel && (model.published = viewModel.published === null ? null : new Date(viewModel.published));
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);

			return model;
		}
	},
	[ArticlePreviewModel.name]: class ComposedArticlePreviewModel extends ArticlePreviewModel {
		async map() {
			return {
				images: (await this.$$model.images.includeTree(ViewModel.mappings[ArticleImageViewModel.name].items).toArray()).map(item => new ArticleImageViewModel(item)),
				oracleProposal: new OracleProposalSummaryModel(await BaseServer.unwrap(this.$$model.oracleProposal)),
				publication: new PublicationSummaryModel(await BaseServer.unwrap(this.$$model.publication)),
				body: this.$$model.body,
				id: this.$$model.id,
				published: this.$$model.published,
				title: this.$$model.title
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get images() {
					return ViewModel.mappings[ArticleImageViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "images-ArticlePreviewModel"]
					);
				},
				get oracleProposal() {
					return ViewModel.mappings[OracleProposalSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "oracleProposal-ArticlePreviewModel"]
					);
				},
				get publication() {
					return ViewModel.mappings[PublicationSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "publication-ArticlePreviewModel"]
					);
				},
				body: true,
				id: true,
				published: true,
				title: true
			};
		};

		static toViewModel(data) {
			const item = new ArticlePreviewModel(null);
			"images" in data && (item.images = data.images && [...data.images].map(i => ViewModel.mappings[ArticleImageViewModel.name].toViewModel(i)));
			"oracleProposal" in data && (item.oracleProposal = data.oracleProposal && ViewModel.mappings[OracleProposalSummaryModel.name].toViewModel(data.oracleProposal));
			"publication" in data && (item.publication = data.publication && ViewModel.mappings[PublicationSummaryModel.name].toViewModel(data.publication));
			"body" in data && (item.body = data.body === null ? null : `${data.body}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"published" in data && (item.published = data.published === null ? null : new Date(data.published));
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);

			return item;
		}

		static async toModel(viewModel: ArticlePreviewModel) {
			let model: Article;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Article).find(viewModel.id)
			} else {
				model = new Article();
			}
			
			"images" in viewModel && (null);
			"oracleProposal" in viewModel && (model.oracleProposal.id = viewModel.oracleProposal ? viewModel.oracleProposal.id : null);
			"publication" in viewModel && (model.publication.id = viewModel.publication ? viewModel.publication.id : null);
			"body" in viewModel && (model.body = viewModel.body === null ? null : `${viewModel.body}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"published" in viewModel && (model.published = viewModel.published === null ? null : new Date(viewModel.published));
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);

			return model;
		}
	},
	[ArticleOpinionViewModel.name]: class ComposedArticleOpinionViewModel extends ArticleOpinionViewModel {
		async map() {
			return {
				author: new ResidentSummaryModel(await BaseServer.unwrap(this.$$model.author)),
				comment: this.$$model.comment,
				commented: this.$$model.commented,
				id: this.$$model.id
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get author() {
					return ViewModel.mappings[ResidentSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "author-ArticleOpinionViewModel"]
					);
				},
				comment: true,
				commented: true,
				id: true
			};
		};

		static toViewModel(data) {
			const item = new ArticleOpinionViewModel(null);
			"author" in data && (item.author = data.author && ViewModel.mappings[ResidentSummaryModel.name].toViewModel(data.author));
			"comment" in data && (item.comment = data.comment === null ? null : `${data.comment}`);
			"commented" in data && (item.commented = data.commented === null ? null : new Date(data.commented));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);

			return item;
		}

		static async toModel(viewModel: ArticleOpinionViewModel) {
			let model: ArticleOpinion;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ArticleOpinion).find(viewModel.id)
			} else {
				model = new ArticleOpinion();
			}
			
			"author" in viewModel && (model.author.id = viewModel.author ? viewModel.author.id : null);
			"comment" in viewModel && (model.comment = viewModel.comment === null ? null : `${viewModel.comment}`);
			"commented" in viewModel && (model.commented = viewModel.commented === null ? null : new Date(viewModel.commented));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);

			return model;
		}
	},
	[ArticleImageViewModel.name]: class ComposedArticleImageViewModel extends ArticleImageViewModel {
		async map() {
			return {
				caption: this.$$model.caption,
				id: this.$$model.id
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				caption: true,
				id: true
			};
		};

		static toViewModel(data) {
			const item = new ArticleImageViewModel(null);
			"caption" in data && (item.caption = data.caption === null ? null : `${data.caption}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);

			return item;
		}

		static async toModel(viewModel: ArticleImageViewModel) {
			let model: ArticleImage;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ArticleImage).find(viewModel.id)
			} else {
				model = new ArticleImage();
			}
			
			"caption" in viewModel && (model.caption = viewModel.caption === null ? null : `${viewModel.caption}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);

			return model;
		}
	},
	[DraftSummaryModel.name]: class ComposedDraftSummaryModel extends DraftSummaryModel {
		async map() {
			return {
				publication: new PublicationSummaryModel(await BaseServer.unwrap(this.$$model.publication)),
				draft: this.$$model.draft,
				id: this.$$model.id,
				title: this.$$model.title
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get publication() {
					return ViewModel.mappings[PublicationSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "publication-DraftSummaryModel"]
					);
				},
				draft: true,
				id: true,
				title: true
			};
		};

		static toViewModel(data) {
			const item = new DraftSummaryModel(null);
			"publication" in data && (item.publication = data.publication && ViewModel.mappings[PublicationSummaryModel.name].toViewModel(data.publication));
			"draft" in data && (item.draft = data.draft === null ? null : `${data.draft}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);

			return item;
		}

		static async toModel(viewModel: DraftSummaryModel) {
			let model: Article;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Article).find(viewModel.id)
			} else {
				model = new Article();
			}
			
			"publication" in viewModel && (model.publication.id = viewModel.publication ? viewModel.publication.id : null);
			"draft" in viewModel && (model.draft = viewModel.draft === null ? null : `${viewModel.draft}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);

			return model;
		}
	},
	[DraftAnswerViewModel.name]: class ComposedDraftAnswerViewModel extends DraftAnswerViewModel {
		async map() {
			return {
				content: this.$$model.content,
				id: this.$$model.id,
				orderIndex: this.$$model.orderIndex
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				content: true,
				id: true,
				orderIndex: true
			};
		};

		static toViewModel(data) {
			const item = new DraftAnswerViewModel(null);
			"content" in data && (item.content = data.content === null ? null : `${data.content}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"orderIndex" in data && (item.orderIndex = data.orderIndex === null ? null : +data.orderIndex);

			return item;
		}

		static async toModel(viewModel: DraftAnswerViewModel) {
			let model: ArticleDraftAnswer;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ArticleDraftAnswer).find(viewModel.id)
			} else {
				model = new ArticleDraftAnswer();
			}
			
			"content" in viewModel && (model.content = viewModel.content === null ? null : `${viewModel.content}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"orderIndex" in viewModel && (model.orderIndex = viewModel.orderIndex === null ? null : +viewModel.orderIndex);

			return model;
		}
	},
	[DraftQuestionViewModel.name]: class ComposedDraftQuestionViewModel extends DraftQuestionViewModel {
		async map() {
			return {
				answers: (await this.$$model.answers.includeTree(ViewModel.mappings[DraftAnswerViewModel.name].items).toArray()).map(item => new DraftAnswerViewModel(item)),
				answerId: this.$$model.answerId,
				detail: this.$$model.detail,
				id: this.$$model.id,
				orderIndex: this.$$model.orderIndex,
				question: this.$$model.question
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get answers() {
					return ViewModel.mappings[DraftAnswerViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "answers-DraftQuestionViewModel"]
					);
				},
				answerId: true,
				detail: true,
				id: true,
				orderIndex: true,
				question: true
			};
		};

		static toViewModel(data) {
			const item = new DraftQuestionViewModel(null);
			"answers" in data && (item.answers = data.answers && [...data.answers].map(i => ViewModel.mappings[DraftAnswerViewModel.name].toViewModel(i)));
			"answerId" in data && (item.answerId = data.answerId === null ? null : `${data.answerId}`);
			"detail" in data && (item.detail = data.detail === null ? null : `${data.detail}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"orderIndex" in data && (item.orderIndex = data.orderIndex === null ? null : +data.orderIndex);
			"question" in data && (item.question = data.question === null ? null : `${data.question}`);

			return item;
		}

		static async toModel(viewModel: DraftQuestionViewModel) {
			let model: ArticleDraftQuestion;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ArticleDraftQuestion).find(viewModel.id)
			} else {
				model = new ArticleDraftQuestion();
			}
			
			"answers" in viewModel && (null);
			"answerId" in viewModel && (model.answerId = viewModel.answerId === null ? null : `${viewModel.answerId}`);
			"detail" in viewModel && (model.detail = viewModel.detail === null ? null : `${viewModel.detail}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"orderIndex" in viewModel && (model.orderIndex = viewModel.orderIndex === null ? null : +viewModel.orderIndex);
			"question" in viewModel && (model.question = viewModel.question === null ? null : `${viewModel.question}`);

			return model;
		}
	},
	[PublicationSummaryModel.name]: class ComposedPublicationSummaryModel extends PublicationSummaryModel {
		async map() {
			return {
				company: new CompanySummaryModel(await BaseServer.unwrap(this.$$model.company)),
				description: this.$$model.description,
				id: this.$$model.id,
				name: this.$$model.name,
				tag: this.$$model.tag
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get company() {
					return ViewModel.mappings[CompanySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "company-PublicationSummaryModel"]
					);
				},
				description: true,
				id: true,
				name: true,
				tag: true
			};
		};

		static toViewModel(data) {
			const item = new PublicationSummaryModel(null);
			"company" in data && (item.company = data.company && ViewModel.mappings[CompanySummaryModel.name].toViewModel(data.company));
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);

			return item;
		}

		static async toModel(viewModel: PublicationSummaryModel) {
			let model: Publication;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Publication).find(viewModel.id)
			} else {
				model = new Publication();
			}
			
			"company" in viewModel && (model.company.id = viewModel.company ? viewModel.company.id : null);
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);

			return model;
		}
	},
	[ChatInteractionViewModel.name]: class ComposedChatInteractionViewModel extends ChatInteractionViewModel {
		async map() {
			return {
				containsInformationRequest: this.$$model.containsInformationRequest,
				id: this.$$model.id,
				question: this.$$model.question,
				responded: this.$$model.responded,
				response: this.$$model.response
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				containsInformationRequest: true,
				id: true,
				question: true,
				responded: true,
				response: true
			};
		};

		static toViewModel(data) {
			const item = new ChatInteractionViewModel(null);
			"containsInformationRequest" in data && (item.containsInformationRequest = !!data.containsInformationRequest);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"question" in data && (item.question = data.question === null ? null : `${data.question}`);
			"responded" in data && (item.responded = data.responded === null ? null : new Date(data.responded));
			"response" in data && (item.response = data.response === null ? null : `${data.response}`);

			return item;
		}

		static async toModel(viewModel: ChatInteractionViewModel) {
			let model: ChatInteraction;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ChatInteraction).find(viewModel.id)
			} else {
				model = new ChatInteraction();
			}
			
			"containsInformationRequest" in viewModel && (model.containsInformationRequest = !!viewModel.containsInformationRequest);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"question" in viewModel && (model.question = viewModel.question === null ? null : `${viewModel.question}`);
			"responded" in viewModel && (model.responded = viewModel.responded === null ? null : new Date(viewModel.responded));
			"response" in viewModel && (model.response = viewModel.response === null ? null : `${viewModel.response}`);

			return model;
		}
	},
	[QueuedTaskViewModel.name]: class ComposedQueuedTaskViewModel extends QueuedTaskViewModel {
		async map() {
			return {
				name: this.$$model.name,
				urgent: this.$$model.urgent,
				usesWorker: this.$$model.usesWorker,
				enabled: this.$$model.enabled,
				running: this.$$model.running,
				nextRunAt: this.$$model.nextRunAt,
				lastStartedAt: this.$$model.lastStartedAt,
				lastError: this.$$model.lastError,
				logs: this.$$model.logs
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				name: true,
				urgent: true,
				usesWorker: true,
				enabled: true,
				running: true,
				nextRunAt: true,
				lastStartedAt: true,
				lastError: true,
				logs: true
			};
		};

		static toViewModel(data) {
			const item = new QueuedTaskViewModel(null);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"urgent" in data && (item.urgent = !!data.urgent);
			"usesWorker" in data && (item.usesWorker = !!data.usesWorker);
			"enabled" in data && (item.enabled = !!data.enabled);
			"running" in data && (item.running = !!data.running);
			"nextRunAt" in data && (item.nextRunAt = data.nextRunAt === null ? null : +data.nextRunAt);
			"lastStartedAt" in data && (item.lastStartedAt = data.lastStartedAt === null ? null : +data.lastStartedAt);
			"lastError" in data && (item.lastError = data.lastError === null ? null : `${data.lastError}`);
			"logs" in data && (item.logs = data.logs === null ? null : `${data.logs}`);

			return item;
		}

		static async toModel(viewModel: QueuedTaskViewModel) {
			const model = new QueuedTaskStatus();
			
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"urgent" in viewModel && (model.urgent = !!viewModel.urgent);
			"usesWorker" in viewModel && (model.usesWorker = !!viewModel.usesWorker);
			"enabled" in viewModel && (model.enabled = !!viewModel.enabled);
			"running" in viewModel && (model.running = !!viewModel.running);
			"nextRunAt" in viewModel && (model.nextRunAt = viewModel.nextRunAt === null ? null : +viewModel.nextRunAt);
			"lastStartedAt" in viewModel && (model.lastStartedAt = viewModel.lastStartedAt === null ? null : +viewModel.lastStartedAt);
			"lastError" in viewModel && (model.lastError = viewModel.lastError === null ? null : `${viewModel.lastError}`);
			"logs" in viewModel && (model.logs = viewModel.logs === null ? null : `${viewModel.logs}`);

			return model;
		}
	},
	[AssetViewModel.name]: class ComposedAssetViewModel extends AssetViewModel {
		async map() {
			return {
				id: this.$$model.id,
				name: this.$$model.name,
				value: this.$$model.value
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				name: true,
				value: true
			};
		};

		static toViewModel(data) {
			const item = new AssetViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"value" in data && (item.value = data.value === null ? null : +data.value);

			return item;
		}

		static async toModel(viewModel: AssetViewModel) {
			let model: Asset;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Asset).find(viewModel.id)
			} else {
				model = new Asset();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"value" in viewModel && (model.value = viewModel.value === null ? null : +viewModel.value);

			return model;
		}
	},
	[ValuationSummaryModel.name]: class ComposedValuationSummaryModel extends ValuationSummaryModel {
		async map() {
			return {
				id: this.$$model.id,
				price: this.$$model.price
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				price: true
			};
		};

		static toViewModel(data) {
			const item = new ValuationSummaryModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"price" in data && (item.price = data.price === null ? null : +data.price);

			return item;
		}

		static async toModel(viewModel: ValuationSummaryModel) {
			let model: Valuation;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Valuation).find(viewModel.id)
			} else {
				model = new Valuation();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"price" in viewModel && (model.price = viewModel.price === null ? null : +viewModel.price);

			return model;
		}
	},
	[TrafficAnalysisSampleViewModel.name]: class ComposedTrafficAnalysisSampleViewModel extends TrafficAnalysisSampleViewModel {
		async map() {
			return {
				id: this.$$model.id,
				tag: this.$$model.tag,
				givenName: this.$$model.givenName,
				familyName: this.$$model.familyName,
				purpose: this.$$model.purpose,
				path: this.$$model.path
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				tag: true,
				givenName: true,
				familyName: true,
				purpose: true,
				path: true
			};
		};

		static toViewModel(data) {
			const item = new TrafficAnalysisSampleViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);
			"givenName" in data && (item.givenName = data.givenName === null ? null : `${data.givenName}`);
			"familyName" in data && (item.familyName = data.familyName === null ? null : `${data.familyName}`);
			"purpose" in data && (item.purpose = data.purpose === null ? null : `${data.purpose}`);
			"path" in data && (item.path = data.path === null ? null : `${data.path}`);

			return item;
		}

		static async toModel(viewModel: TrafficAnalysisSampleViewModel) {
			let model: TrafficAnalysisSampleModel;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TrafficAnalysisSampleModel).find(viewModel.id)
			} else {
				model = new TrafficAnalysisSampleModel();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);
			"givenName" in viewModel && (model.givenName = viewModel.givenName === null ? null : `${viewModel.givenName}`);
			"familyName" in viewModel && (model.familyName = viewModel.familyName === null ? null : `${viewModel.familyName}`);
			"purpose" in viewModel && (model.purpose = viewModel.purpose === null ? null : `${viewModel.purpose}`);
			"path" in viewModel && (model.path = viewModel.path === null ? null : `${viewModel.path}`);

			return model;
		}
	},
	[TrainStationExitViewModel.name]: class ComposedTrainStationExitViewModel extends TrainStationExitViewModel {
		async map() {
			return {
				station: new TrainStationViewModel(await BaseServer.unwrap(this.$$model.station)),
				id: this.$$model.id,
				inbound: this.$$model.inbound,
				position: this.$$model.position
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get station() {
					return ViewModel.mappings[TrainStationViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "station-TrainStationExitViewModel"]
					);
				},
				id: true,
				inbound: true,
				position: true
			};
		};

		static toViewModel(data) {
			const item = new TrainStationExitViewModel(null);
			"station" in data && (item.station = data.station && ViewModel.mappings[TrainStationViewModel.name].toViewModel(data.station));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"inbound" in data && (item.inbound = !!data.inbound);
			"position" in data && (item.position = data.position === null ? null : `${data.position}`);

			return item;
		}

		static async toModel(viewModel: TrainStationExitViewModel) {
			let model: TrainStationExit;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TrainStationExit).find(viewModel.id)
			} else {
				model = new TrainStationExit();
			}
			
			"station" in viewModel && (model.station.id = viewModel.station ? viewModel.station.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"inbound" in viewModel && (model.inbound = !!viewModel.inbound);
			"position" in viewModel && (model.position = viewModel.position === null ? null : `${viewModel.position}`);

			return model;
		}
	},
	[TrainRouteClassViewModel.name]: class ComposedTrainRouteClassViewModel extends TrainRouteClassViewModel {
		async map() {
			return {
				id: this.$$model.id,
				name: this.$$model.name,
				stopDwellTimeSeconds: this.$$model.stopDwellTimeSeconds,
				trainSpeedUnitsPerSecond: this.$$model.trainSpeedUnitsPerSecond
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				name: true,
				stopDwellTimeSeconds: true,
				trainSpeedUnitsPerSecond: true
			};
		};

		static toViewModel(data) {
			const item = new TrainRouteClassViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"stopDwellTimeSeconds" in data && (item.stopDwellTimeSeconds = data.stopDwellTimeSeconds === null ? null : +data.stopDwellTimeSeconds);
			"trainSpeedUnitsPerSecond" in data && (item.trainSpeedUnitsPerSecond = data.trainSpeedUnitsPerSecond === null ? null : +data.trainSpeedUnitsPerSecond);

			return item;
		}

		static async toModel(viewModel: TrainRouteClassViewModel) {
			let model: TrainRouteClass;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TrainRouteClass).find(viewModel.id)
			} else {
				model = new TrainRouteClass();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"stopDwellTimeSeconds" in viewModel && (model.stopDwellTimeSeconds = viewModel.stopDwellTimeSeconds === null ? null : +viewModel.stopDwellTimeSeconds);
			"trainSpeedUnitsPerSecond" in viewModel && (model.trainSpeedUnitsPerSecond = viewModel.trainSpeedUnitsPerSecond === null ? null : +viewModel.trainSpeedUnitsPerSecond);

			return model;
		}
	},
	[TrainRouteSummaryModel.name]: class ComposedTrainRouteSummaryModel extends TrainRouteSummaryModel {
		async map() {
			return {
				class: new TrainRouteClassViewModel(await BaseServer.unwrap(this.$$model.class)),
				closed: this.$$model.closed,
				code: this.$$model.code,
				color: this.$$model.color,
				id: this.$$model.id,
				name: this.$$model.name,
				opened: this.$$model.opened,
				textColor: this.$$model.textColor
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get class() {
					return ViewModel.mappings[TrainRouteClassViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "class-TrainRouteSummaryModel"]
					);
				},
				closed: true,
				code: true,
				color: true,
				id: true,
				name: true,
				opened: true,
				textColor: true
			};
		};

		static toViewModel(data) {
			const item = new TrainRouteSummaryModel(null);
			"class" in data && (item.class = data.class && ViewModel.mappings[TrainRouteClassViewModel.name].toViewModel(data.class));
			"closed" in data && (item.closed = data.closed === null ? null : new Date(data.closed));
			"code" in data && (item.code = data.code === null ? null : `${data.code}`);
			"color" in data && (item.color = data.color === null ? null : `${data.color}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"opened" in data && (item.opened = data.opened === null ? null : new Date(data.opened));
			"textColor" in data && (item.textColor = data.textColor === null ? null : `${data.textColor}`);

			return item;
		}

		static async toModel(viewModel: TrainRouteSummaryModel) {
			let model: TrainRoute;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TrainRoute).find(viewModel.id)
			} else {
				model = new TrainRoute();
			}
			
			"class" in viewModel && (model.class.id = viewModel.class ? viewModel.class.id : null);
			"closed" in viewModel && (model.closed = viewModel.closed === null ? null : new Date(viewModel.closed));
			"code" in viewModel && (model.code = viewModel.code === null ? null : `${viewModel.code}`);
			"color" in viewModel && (model.color = viewModel.color === null ? null : `${viewModel.color}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"opened" in viewModel && (model.opened = viewModel.opened === null ? null : new Date(viewModel.opened));
			"textColor" in viewModel && (model.textColor = viewModel.textColor === null ? null : `${viewModel.textColor}`);

			return model;
		}
	},
	[TrainRoutePathViewModel.name]: class ComposedTrainRoutePathViewModel extends TrainRoutePathViewModel {
		async map() {
			return {
				id: this.$$model.id,
				path: this.$$model.path
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				path: true
			};
		};

		static toViewModel(data) {
			const item = new TrainRoutePathViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"path" in data && (item.path = data.path === null ? null : `${data.path}`);

			return item;
		}

		static async toModel(viewModel: TrainRoutePathViewModel) {
			let model: TrainRoutePath;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TrainRoutePath).find(viewModel.id)
			} else {
				model = new TrainRoutePath();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"path" in viewModel && (model.path = viewModel.path === null ? null : `${viewModel.path}`);

			return model;
		}
	},
	[TrainStationViewModel.name]: class ComposedTrainStationViewModel extends TrainStationViewModel {
		async map() {
			return {
				property: new PropertySummaryModel(await BaseServer.unwrap(this.$$model.property)),
				id: this.$$model.id,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get property() {
					return ViewModel.mappings[PropertySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "property-TrainStationViewModel"]
					);
				},
				id: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new TrainStationViewModel(null);
			"property" in data && (item.property = data.property && ViewModel.mappings[PropertySummaryModel.name].toViewModel(data.property));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: TrainStationViewModel) {
			let model: TrainStation;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TrainStation).find(viewModel.id)
			} else {
				model = new TrainStation();
			}
			
			"property" in viewModel && (model.property.id = viewModel.property ? viewModel.property.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[PropertyTrainStationViewModel.name]: class ComposedPropertyTrainStationViewModel extends PropertyTrainStationViewModel {
		async map() {
			return {
				stops: (await this.$$model.stops.includeTree(ViewModel.mappings[StationTrainStopViewModel.name].items).toArray()).map(item => new StationTrainStopViewModel(item)),
				id: this.$$model.id,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get stops() {
					return ViewModel.mappings[StationTrainStopViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "stops-PropertyTrainStationViewModel"]
					);
				},
				id: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new PropertyTrainStationViewModel(null);
			"stops" in data && (item.stops = data.stops && [...data.stops].map(i => ViewModel.mappings[StationTrainStopViewModel.name].toViewModel(i)));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: PropertyTrainStationViewModel) {
			let model: TrainStation;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TrainStation).find(viewModel.id)
			} else {
				model = new TrainStation();
			}
			
			"stops" in viewModel && (null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[TrainStopViewModel.name]: class ComposedTrainStopViewModel extends TrainStopViewModel {
		async map() {
			return {
				closed: this.$$model.closed,
				id: this.$$model.id,
				name: this.$$model.name,
				opened: this.$$model.opened,
				stationId: this.$$model.stationId,
				trackPosition: this.$$model.trackPosition
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				closed: true,
				id: true,
				name: true,
				opened: true,
				stationId: true,
				trackPosition: true
			};
		};

		static toViewModel(data) {
			const item = new TrainStopViewModel(null);
			"closed" in data && (item.closed = data.closed === null ? null : new Date(data.closed));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"opened" in data && (item.opened = data.opened === null ? null : new Date(data.opened));
			"stationId" in data && (item.stationId = data.stationId === null ? null : `${data.stationId}`);
			"trackPosition" in data && (item.trackPosition = data.trackPosition === null ? null : `${data.trackPosition}`);

			return item;
		}

		static async toModel(viewModel: TrainStopViewModel) {
			let model: TrainStop;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TrainStop).find(viewModel.id)
			} else {
				model = new TrainStop();
			}
			
			"closed" in viewModel && (model.closed = viewModel.closed === null ? null : new Date(viewModel.closed));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"opened" in viewModel && (model.opened = viewModel.opened === null ? null : new Date(viewModel.opened));
			"stationId" in viewModel && (model.stationId = viewModel.stationId === null ? null : `${viewModel.stationId}`);
			"trackPosition" in viewModel && (model.trackPosition = viewModel.trackPosition === null ? null : `${viewModel.trackPosition}`);

			return model;
		}
	},
	[StationTrainStopViewModel.name]: class ComposedStationTrainStopViewModel extends StationTrainStopViewModel {
		async map() {
			return {
				route: new TrainRouteViewModel(await BaseServer.unwrap(this.$$model.route)),
				closed: this.$$model.closed,
				downPlatform: this.$$model.downPlatform,
				id: this.$$model.id,
				name: this.$$model.name,
				opened: this.$$model.opened,
				upPlatform: this.$$model.upPlatform
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get route() {
					return ViewModel.mappings[TrainRouteViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "route-StationTrainStopViewModel"]
					);
				},
				closed: true,
				downPlatform: true,
				id: true,
				name: true,
				opened: true,
				upPlatform: true
			};
		};

		static toViewModel(data) {
			const item = new StationTrainStopViewModel(null);
			"route" in data && (item.route = data.route && ViewModel.mappings[TrainRouteViewModel.name].toViewModel(data.route));
			"closed" in data && (item.closed = data.closed === null ? null : new Date(data.closed));
			"downPlatform" in data && (item.downPlatform = data.downPlatform === null ? null : `${data.downPlatform}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"opened" in data && (item.opened = data.opened === null ? null : new Date(data.opened));
			"upPlatform" in data && (item.upPlatform = data.upPlatform === null ? null : `${data.upPlatform}`);

			return item;
		}

		static async toModel(viewModel: StationTrainStopViewModel) {
			let model: TrainStop;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TrainStop).find(viewModel.id)
			} else {
				model = new TrainStop();
			}
			
			"route" in viewModel && (model.route.id = viewModel.route ? viewModel.route.id : null);
			"closed" in viewModel && (model.closed = viewModel.closed === null ? null : new Date(viewModel.closed));
			"downPlatform" in viewModel && (model.downPlatform = viewModel.downPlatform === null ? null : `${viewModel.downPlatform}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"opened" in viewModel && (model.opened = viewModel.opened === null ? null : new Date(viewModel.opened));
			"upPlatform" in viewModel && (model.upPlatform = viewModel.upPlatform === null ? null : `${viewModel.upPlatform}`);

			return model;
		}
	},
	[BillViewModel.name]: class ComposedBillViewModel extends BillViewModel {
		async map() {
			return {
				honestiums: (await this.$$model.honestiums.includeTree(ViewModel.mappings[HonestiumViewModel.name].items).toArray()).map(item => new HonestiumViewModel(item)),
				scope: new DistrictViewModel(await BaseServer.unwrap(this.$$model.scope)),
				certified: this.$$model.certified,
				description: this.$$model.description,
				id: this.$$model.id,
				pro: this.$$model.pro,
				summary: this.$$model.summary,
				tag: this.$$model.tag,
				title: this.$$model.title
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get honestiums() {
					return ViewModel.mappings[HonestiumViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "honestiums-BillViewModel"]
					);
				},
				get scope() {
					return ViewModel.mappings[DistrictViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "scope-BillViewModel"]
					);
				},
				certified: true,
				description: true,
				id: true,
				pro: true,
				summary: true,
				tag: true,
				title: true
			};
		};

		static toViewModel(data) {
			const item = new BillViewModel(null);
			"honestiums" in data && (item.honestiums = data.honestiums && [...data.honestiums].map(i => ViewModel.mappings[HonestiumViewModel.name].toViewModel(i)));
			"scope" in data && (item.scope = data.scope && ViewModel.mappings[DistrictViewModel.name].toViewModel(data.scope));
			"certified" in data && (item.certified = data.certified === null ? null : new Date(data.certified));
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"pro" in data && (item.pro = !!data.pro);
			"summary" in data && (item.summary = data.summary === null ? null : `${data.summary}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);

			return item;
		}

		static async toModel(viewModel: BillViewModel) {
			let model: Bill;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Bill).find(viewModel.id)
			} else {
				model = new Bill();
			}
			
			"honestiums" in viewModel && (null);
			"scope" in viewModel && (model.scope.id = viewModel.scope ? viewModel.scope.id : null);
			"certified" in viewModel && (model.certified = viewModel.certified === null ? null : new Date(viewModel.certified));
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"pro" in viewModel && (model.pro = !!viewModel.pro);
			"summary" in viewModel && (model.summary = viewModel.summary === null ? null : `${viewModel.summary}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);

			return model;
		}
	},
	[HonestiumViewModel.name]: class ComposedHonestiumViewModel extends HonestiumViewModel {
		async map() {
			return {
				answer: this.$$model.answer,
				answered: this.$$model.answered,
				id: this.$$model.id,
				pro: this.$$model.pro,
				question: this.$$model.question
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				answer: true,
				answered: true,
				id: true,
				pro: true,
				question: true
			};
		};

		static toViewModel(data) {
			const item = new HonestiumViewModel(null);
			"answer" in data && (item.answer = data.answer === null ? null : `${data.answer}`);
			"answered" in data && (item.answered = data.answered === null ? null : new Date(data.answered));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"pro" in data && (item.pro = !!data.pro);
			"question" in data && (item.question = data.question === null ? null : `${data.question}`);

			return item;
		}

		static async toModel(viewModel: HonestiumViewModel) {
			let model: BillHonestium;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(BillHonestium).find(viewModel.id)
			} else {
				model = new BillHonestium();
			}
			
			"answer" in viewModel && (model.answer = viewModel.answer === null ? null : `${viewModel.answer}`);
			"answered" in viewModel && (model.answered = viewModel.answered === null ? null : new Date(viewModel.answered));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"pro" in viewModel && (model.pro = !!viewModel.pro);
			"question" in viewModel && (model.question = viewModel.question === null ? null : `${viewModel.question}`);

			return model;
		}
	},
	[DistrictSummaryModel.name]: class ComposedDistrictSummaryModel extends DistrictSummaryModel {
		async map() {
			return {
				id: this.$$model.id,
				includeInMinimap: this.$$model.includeInMinimap,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				includeInMinimap: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new DistrictSummaryModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"includeInMinimap" in data && (item.includeInMinimap = !!data.includeInMinimap);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: DistrictSummaryModel) {
			let model: District;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(District).find(viewModel.id)
			} else {
				model = new District();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"includeInMinimap" in viewModel && (model.includeInMinimap = !!viewModel.includeInMinimap);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[OpenHonestiumViewModel.name]: class ComposedOpenHonestiumViewModel extends OpenHonestiumViewModel {
		async map() {
			return {
				bill: new BillViewModel(await BaseServer.unwrap(this.$$model.bill)),
				answer: this.$$model.answer,
				id: this.$$model.id,
				pro: this.$$model.pro,
				question: this.$$model.question
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get bill() {
					return ViewModel.mappings[BillViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "bill-OpenHonestiumViewModel"]
					);
				},
				answer: true,
				id: true,
				pro: true,
				question: true
			};
		};

		static toViewModel(data) {
			const item = new OpenHonestiumViewModel(null);
			"bill" in data && (item.bill = data.bill && ViewModel.mappings[BillViewModel.name].toViewModel(data.bill));
			"answer" in data && (item.answer = data.answer === null ? null : `${data.answer}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"pro" in data && (item.pro = !!data.pro);
			"question" in data && (item.question = data.question === null ? null : `${data.question}`);

			return item;
		}

		static async toModel(viewModel: OpenHonestiumViewModel) {
			let model: BillHonestium;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(BillHonestium).find(viewModel.id)
			} else {
				model = new BillHonestium();
			}
			
			"bill" in viewModel && (model.bill.id = viewModel.bill ? viewModel.bill.id : null);
			"answer" in viewModel && (model.answer = viewModel.answer === null ? null : `${viewModel.answer}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"pro" in viewModel && (model.pro = !!viewModel.pro);
			"question" in viewModel && (model.question = viewModel.question === null ? null : `${viewModel.question}`);

			return model;
		}
	},
	[VoteViewModel.name]: class ComposedVoteViewModel extends VoteViewModel {
		async map() {
			return {
				id: this.$$model.id,
				pro: this.$$model.pro,
				reason: this.$$model.reason,
				submitted: this.$$model.submitted
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				pro: true,
				reason: true,
				submitted: true
			};
		};

		static toViewModel(data) {
			const item = new VoteViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"pro" in data && (item.pro = !!data.pro);
			"reason" in data && (item.reason = data.reason === null ? null : `${data.reason}`);
			"submitted" in data && (item.submitted = data.submitted === null ? null : new Date(data.submitted));

			return item;
		}

		static async toModel(viewModel: VoteViewModel) {
			let model: Vote;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Vote).find(viewModel.id)
			} else {
				model = new Vote();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"pro" in viewModel && (model.pro = !!viewModel.pro);
			"reason" in viewModel && (model.reason = viewModel.reason === null ? null : `${viewModel.reason}`);
			"submitted" in viewModel && (model.submitted = viewModel.submitted === null ? null : new Date(viewModel.submitted));

			return model;
		}
	},
	[VoteTickerViewModel.name]: class ComposedVoteTickerViewModel extends VoteTickerViewModel {
		async map() {
			return {
				pro: this.$$model.pro,
				submitted: this.$$model.submitted
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				pro: true,
				submitted: true
			};
		};

		static toViewModel(data) {
			const item = new VoteTickerViewModel(null);
			"pro" in data && (item.pro = !!data.pro);
			"submitted" in data && (item.submitted = data.submitted === null ? null : new Date(data.submitted));

			return item;
		}

		static async toModel(viewModel: VoteTickerViewModel) {
			const model = new Vote();
			
			"pro" in viewModel && (model.pro = !!viewModel.pro);
			"submitted" in viewModel && (model.submitted = viewModel.submitted === null ? null : new Date(viewModel.submitted));

			return model;
		}
	},
	[LoreSummaryViewModel.name]: class ComposedLoreSummaryViewModel extends LoreSummaryViewModel {
		async map() {
			return {
				facts: this.$$model.facts,
				id: this.$$model.id,
				source: this.$$model.source,
				timestamp: this.$$model.timestamp,
				title: this.$$model.title
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				facts: true,
				id: true,
				source: true,
				timestamp: true,
				title: true
			};
		};

		static toViewModel(data) {
			const item = new LoreSummaryViewModel(null);
			"facts" in data && (item.facts = data.facts === null ? null : `${data.facts}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"source" in data && (item.source = data.source === null ? null : `${data.source}`);
			"timestamp" in data && (item.timestamp = data.timestamp === null ? null : new Date(data.timestamp));
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);

			return item;
		}

		static async toModel(viewModel: LoreSummaryViewModel) {
			let model: Lore;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Lore).find(viewModel.id)
			} else {
				model = new Lore();
			}
			
			"facts" in viewModel && (model.facts = viewModel.facts === null ? null : `${viewModel.facts}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"source" in viewModel && (model.source = viewModel.source === null ? null : `${viewModel.source}`);
			"timestamp" in viewModel && (model.timestamp = viewModel.timestamp === null ? null : new Date(viewModel.timestamp));
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);

			return model;
		}
	},
	[LoreProposalViewModel.name]: class ComposedLoreProposalViewModel extends LoreProposalViewModel {
		async map() {
			return {
				context: this.$$model.context,
				id: this.$$model.id,
				title: this.$$model.title,
				valid: this.$$model.valid,
				validation: this.$$model.validation
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				context: true,
				id: true,
				title: true,
				valid: true,
				validation: true
			};
		};

		static toViewModel(data) {
			const item = new LoreProposalViewModel(null);
			"context" in data && (item.context = data.context === null ? null : `${data.context}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);
			"valid" in data && (item.valid = !!data.valid);
			"validation" in data && (item.validation = data.validation === null ? null : `${data.validation}`);

			return item;
		}

		static async toModel(viewModel: LoreProposalViewModel) {
			let model: LoreProposal;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(LoreProposal).find(viewModel.id)
			} else {
				model = new LoreProposal();
			}
			
			"context" in viewModel && (model.context = viewModel.context === null ? null : `${viewModel.context}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);
			"valid" in viewModel && (model.valid = !!viewModel.valid);
			"validation" in viewModel && (model.validation = viewModel.validation === null ? null : `${viewModel.validation}`);

			return model;
		}
	},
	[LoreQueryViewModel.name]: class ComposedLoreQueryViewModel extends LoreQueryViewModel {
		async map() {
			return {
				sources: (await this.$$model.sources.includeTree(ViewModel.mappings[LoreQuerySourceViewModel.name].items).toArray()).map(item => new LoreQuerySourceViewModel(item)),
				answer: this.$$model.answer,
				id: this.$$model.id,
				question: this.$$model.question
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get sources() {
					return ViewModel.mappings[LoreQuerySourceViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "sources-LoreQueryViewModel"]
					);
				},
				answer: true,
				id: true,
				question: true
			};
		};

		static toViewModel(data) {
			const item = new LoreQueryViewModel(null);
			"sources" in data && (item.sources = data.sources && [...data.sources].map(i => ViewModel.mappings[LoreQuerySourceViewModel.name].toViewModel(i)));
			"answer" in data && (item.answer = data.answer === null ? null : `${data.answer}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"question" in data && (item.question = data.question === null ? null : `${data.question}`);

			return item;
		}

		static async toModel(viewModel: LoreQueryViewModel) {
			let model: LoreQuery;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(LoreQuery).find(viewModel.id)
			} else {
				model = new LoreQuery();
			}
			
			"sources" in viewModel && (null);
			"answer" in viewModel && (model.answer = viewModel.answer === null ? null : `${viewModel.answer}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"question" in viewModel && (model.question = viewModel.question === null ? null : `${viewModel.question}`);

			return model;
		}
	},
	[LoreQuerySourceViewModel.name]: class ComposedLoreQuerySourceViewModel extends LoreQuerySourceViewModel {
		async map() {
			return {
				lore: new LoreSummaryViewModel(await BaseServer.unwrap(this.$$model.lore)),
				id: this.$$model.id,
				relation: this.$$model.relation
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get lore() {
					return ViewModel.mappings[LoreSummaryViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "lore-LoreQuerySourceViewModel"]
					);
				},
				id: true,
				relation: true
			};
		};

		static toViewModel(data) {
			const item = new LoreQuerySourceViewModel(null);
			"lore" in data && (item.lore = data.lore && ViewModel.mappings[LoreSummaryViewModel.name].toViewModel(data.lore));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"relation" in data && (item.relation = data.relation === null ? null : `${data.relation}`);

			return item;
		}

		static async toModel(viewModel: LoreQuerySourceViewModel) {
			let model: LoreQuerySource;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(LoreQuerySource).find(viewModel.id)
			} else {
				model = new LoreQuerySource();
			}
			
			"lore" in viewModel && (model.lore.id = viewModel.lore ? viewModel.lore.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"relation" in viewModel && (model.relation = viewModel.relation === null ? null : `${viewModel.relation}`);

			return model;
		}
	},
	[CompanyViewModel.name]: class ComposedCompanyViewModel extends CompanyViewModel {
		async map() {
			return {
				offices: (await this.$$model.offices.includeTree(ViewModel.mappings[OfficeSummaryModel.name].items).toArray()).map(item => new OfficeSummaryModel(item)),
				banner: this.$$model.banner,
				created: this.$$model.created,
				description: this.$$model.description,
				id: this.$$model.id,
				incorporated: this.$$model.incorporated,
				name: this.$$model.name,
				purpose: this.$$model.purpose,
				tag: this.$$model.tag,
				type: this.$$model.type
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get offices() {
					return ViewModel.mappings[OfficeSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "offices-CompanyViewModel"]
					);
				},
				banner: true,
				created: true,
				description: true,
				id: true,
				incorporated: true,
				name: true,
				purpose: true,
				tag: true,
				type: true
			};
		};

		static toViewModel(data) {
			const item = new CompanyViewModel(null);
			"offices" in data && (item.offices = data.offices && [...data.offices].map(i => ViewModel.mappings[OfficeSummaryModel.name].toViewModel(i)));
			"banner" in data && (item.banner = data.banner === null ? null : `${data.banner}`);
			"created" in data && (item.created = data.created === null ? null : new Date(data.created));
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"incorporated" in data && (item.incorporated = data.incorporated === null ? null : new Date(data.incorporated));
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"purpose" in data && (item.purpose = data.purpose === null ? null : `${data.purpose}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);
			"type" in data && (item.type = data.type === null ? null : data.type);

			return item;
		}

		static async toModel(viewModel: CompanyViewModel) {
			let model: Company;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Company).find(viewModel.id)
			} else {
				model = new Company();
			}
			
			"offices" in viewModel && (null);
			"banner" in viewModel && (model.banner = viewModel.banner === null ? null : `${viewModel.banner}`);
			"created" in viewModel && (model.created = viewModel.created === null ? null : new Date(viewModel.created));
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"incorporated" in viewModel && (model.incorporated = viewModel.incorporated === null ? null : new Date(viewModel.incorporated));
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"purpose" in viewModel && (model.purpose = viewModel.purpose === null ? null : `${viewModel.purpose}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);
			"type" in viewModel && (model.type = viewModel.type === null ? null : viewModel.type);

			return model;
		}
	},
	[OfficeViewModel.name]: class ComposedOfficeViewModel extends OfficeViewModel {
		async map() {
			return {
				company: new CompanySummaryModel(await BaseServer.unwrap(this.$$model.company)),
				capacityGrants: (await this.$$model.capacityGrants.includeTree(ViewModel.mappings[OfficeCapacityViewModel.name].items).toArray()).map(item => new OfficeCapacityViewModel(item)),
				workOffers: (await this.$$model.workOffers.includeTree(ViewModel.mappings[WorkOfferSummaryModel.name].items).toArray()).map(item => new WorkOfferSummaryModel(item)),
				property: new PropertySummaryModel(await BaseServer.unwrap(this.$$model.property)),
				id: this.$$model.id,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get company() {
					return ViewModel.mappings[CompanySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "company-OfficeViewModel"]
					);
				},
				get capacityGrants() {
					return ViewModel.mappings[OfficeCapacityViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "capacityGrants-OfficeViewModel"]
					);
				},
				get workOffers() {
					return ViewModel.mappings[WorkOfferSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "workOffers-OfficeViewModel"]
					);
				},
				get property() {
					return ViewModel.mappings[PropertySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "property-OfficeViewModel"]
					);
				},
				id: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new OfficeViewModel(null);
			"company" in data && (item.company = data.company && ViewModel.mappings[CompanySummaryModel.name].toViewModel(data.company));
			"capacityGrants" in data && (item.capacityGrants = data.capacityGrants && [...data.capacityGrants].map(i => ViewModel.mappings[OfficeCapacityViewModel.name].toViewModel(i)));
			"workOffers" in data && (item.workOffers = data.workOffers && [...data.workOffers].map(i => ViewModel.mappings[WorkOfferSummaryModel.name].toViewModel(i)));
			"property" in data && (item.property = data.property && ViewModel.mappings[PropertySummaryModel.name].toViewModel(data.property));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: OfficeViewModel) {
			let model: Office;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Office).find(viewModel.id)
			} else {
				model = new Office();
			}
			
			"company" in viewModel && (model.company.id = viewModel.company ? viewModel.company.id : null);
			"capacityGrants" in viewModel && (null);
			"workOffers" in viewModel && (null);
			"property" in viewModel && (model.property.id = viewModel.property ? viewModel.property.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[OfficeEmployeeModel.name]: class ComposedOfficeEmployeeModel extends OfficeEmployeeModel {
		async map() {
			return {
				company: new CompanySummaryModel(await BaseServer.unwrap(this.$$model.company)),
				property: new PropertySummaryModel(await BaseServer.unwrap(this.$$model.property)),
				id: this.$$model.id,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get company() {
					return ViewModel.mappings[CompanySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "company-OfficeEmployeeModel"]
					);
				},
				get property() {
					return ViewModel.mappings[PropertySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "property-OfficeEmployeeModel"]
					);
				},
				id: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new OfficeEmployeeModel(null);
			"company" in data && (item.company = data.company && ViewModel.mappings[CompanySummaryModel.name].toViewModel(data.company));
			"property" in data && (item.property = data.property && ViewModel.mappings[PropertySummaryModel.name].toViewModel(data.property));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: OfficeEmployeeModel) {
			let model: Office;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Office).find(viewModel.id)
			} else {
				model = new Office();
			}
			
			"company" in viewModel && (model.company.id = viewModel.company ? viewModel.company.id : null);
			"property" in viewModel && (model.property.id = viewModel.property ? viewModel.property.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[WorkOfferEmplymentModel.name]: class ComposedWorkOfferEmplymentModel extends WorkOfferEmplymentModel {
		async map() {
			return {
				office: new OfficeEmployeeModel(await BaseServer.unwrap(this.$$model.office)),
				closed: this.$$model.closed,
				count: this.$$model.count,
				id: this.$$model.id,
				title: this.$$model.title
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get office() {
					return ViewModel.mappings[OfficeEmployeeModel.name].getPrefetchingProperties(
						level,
						[...parents, "office-WorkOfferEmplymentModel"]
					);
				},
				closed: true,
				count: true,
				id: true,
				title: true
			};
		};

		static toViewModel(data) {
			const item = new WorkOfferEmplymentModel(null);
			"office" in data && (item.office = data.office && ViewModel.mappings[OfficeEmployeeModel.name].toViewModel(data.office));
			"closed" in data && (item.closed = data.closed === null ? null : new Date(data.closed));
			"count" in data && (item.count = data.count === null ? null : +data.count);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);

			return item;
		}

		static async toModel(viewModel: WorkOfferEmplymentModel) {
			let model: WorkOffer;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(WorkOffer).find(viewModel.id)
			} else {
				model = new WorkOffer();
			}
			
			"office" in viewModel && (model.office.id = viewModel.office ? viewModel.office.id : null);
			"closed" in viewModel && (model.closed = viewModel.closed === null ? null : new Date(viewModel.closed));
			"count" in viewModel && (model.count = viewModel.count === null ? null : +viewModel.count);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);

			return model;
		}
	},
	[WorkOfferViewModel.name]: class ComposedWorkOfferViewModel extends WorkOfferViewModel {
		async map() {
			return {
				workContracts: (await this.$$model.workContracts.includeTree(ViewModel.mappings[WorkContractViewModel.name].items).toArray()).map(item => new WorkContractViewModel(item)),
				office: new OfficeViewModel(await BaseServer.unwrap(this.$$model.office)),
				closed: this.$$model.closed,
				count: this.$$model.count,
				dailySalary: this.$$model.dailySalary,
				id: this.$$model.id,
				offered: this.$$model.offered,
				task: this.$$model.task,
				title: this.$$model.title
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get workContracts() {
					return ViewModel.mappings[WorkContractViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "workContracts-WorkOfferViewModel"]
					);
				},
				get office() {
					return ViewModel.mappings[OfficeViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "office-WorkOfferViewModel"]
					);
				},
				closed: true,
				count: true,
				dailySalary: true,
				id: true,
				offered: true,
				task: true,
				title: true
			};
		};

		static toViewModel(data) {
			const item = new WorkOfferViewModel(null);
			"workContracts" in data && (item.workContracts = data.workContracts && [...data.workContracts].map(i => ViewModel.mappings[WorkContractViewModel.name].toViewModel(i)));
			"office" in data && (item.office = data.office && ViewModel.mappings[OfficeViewModel.name].toViewModel(data.office));
			"closed" in data && (item.closed = data.closed === null ? null : new Date(data.closed));
			"count" in data && (item.count = data.count === null ? null : +data.count);
			"dailySalary" in data && (item.dailySalary = data.dailySalary === null ? null : +data.dailySalary);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"offered" in data && (item.offered = data.offered === null ? null : new Date(data.offered));
			"task" in data && (item.task = data.task === null ? null : `${data.task}`);
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);

			return item;
		}

		static async toModel(viewModel: WorkOfferViewModel) {
			let model: WorkOffer;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(WorkOffer).find(viewModel.id)
			} else {
				model = new WorkOffer();
			}
			
			"workContracts" in viewModel && (null);
			"office" in viewModel && (model.office.id = viewModel.office ? viewModel.office.id : null);
			"closed" in viewModel && (model.closed = viewModel.closed === null ? null : new Date(viewModel.closed));
			"count" in viewModel && (model.count = viewModel.count === null ? null : +viewModel.count);
			"dailySalary" in viewModel && (model.dailySalary = viewModel.dailySalary === null ? null : +viewModel.dailySalary);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"offered" in viewModel && (model.offered = viewModel.offered === null ? null : new Date(viewModel.offered));
			"task" in viewModel && (model.task = viewModel.task === null ? null : `${viewModel.task}`);
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);

			return model;
		}
	},
	[WorkContractViewModel.name]: class ComposedWorkContractViewModel extends WorkContractViewModel {
		async map() {
			return {
				worker: new ResidentSummaryModel(await BaseServer.unwrap(this.$$model.worker)),
				canceled: this.$$model.canceled,
				dailySalary: this.$$model.dailySalary,
				id: this.$$model.id,
				match: this.$$model.match,
				signed: this.$$model.signed
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get worker() {
					return ViewModel.mappings[ResidentSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "worker-WorkContractViewModel"]
					);
				},
				canceled: true,
				dailySalary: true,
				id: true,
				match: true,
				signed: true
			};
		};

		static toViewModel(data) {
			const item = new WorkContractViewModel(null);
			"worker" in data && (item.worker = data.worker && ViewModel.mappings[ResidentSummaryModel.name].toViewModel(data.worker));
			"canceled" in data && (item.canceled = data.canceled === null ? null : new Date(data.canceled));
			"dailySalary" in data && (item.dailySalary = data.dailySalary === null ? null : +data.dailySalary);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"match" in data && (item.match = data.match === null ? null : `${data.match}`);
			"signed" in data && (item.signed = data.signed === null ? null : new Date(data.signed));

			return item;
		}

		static async toModel(viewModel: WorkContractViewModel) {
			let model: WorkContract;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(WorkContract).find(viewModel.id)
			} else {
				model = new WorkContract();
			}
			
			"worker" in viewModel && (model.worker.id = viewModel.worker ? viewModel.worker.id : null);
			"canceled" in viewModel && (model.canceled = viewModel.canceled === null ? null : new Date(viewModel.canceled));
			"dailySalary" in viewModel && (model.dailySalary = viewModel.dailySalary === null ? null : +viewModel.dailySalary);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"match" in viewModel && (model.match = viewModel.match === null ? null : `${viewModel.match}`);
			"signed" in viewModel && (model.signed = viewModel.signed === null ? null : new Date(viewModel.signed));

			return model;
		}
	},
	[WorkContractEmploymentModel.name]: class ComposedWorkContractEmploymentModel extends WorkContractEmploymentModel {
		async map() {
			return {
				offer: new WorkOfferEmplymentModel(await BaseServer.unwrap(this.$$model.offer)),
				canceled: this.$$model.canceled,
				dailySalary: this.$$model.dailySalary,
				id: this.$$model.id,
				signed: this.$$model.signed
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get offer() {
					return ViewModel.mappings[WorkOfferEmplymentModel.name].getPrefetchingProperties(
						level,
						[...parents, "offer-WorkContractEmploymentModel"]
					);
				},
				canceled: true,
				dailySalary: true,
				id: true,
				signed: true
			};
		};

		static toViewModel(data) {
			const item = new WorkContractEmploymentModel(null);
			"offer" in data && (item.offer = data.offer && ViewModel.mappings[WorkOfferEmplymentModel.name].toViewModel(data.offer));
			"canceled" in data && (item.canceled = data.canceled === null ? null : new Date(data.canceled));
			"dailySalary" in data && (item.dailySalary = data.dailySalary === null ? null : +data.dailySalary);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"signed" in data && (item.signed = data.signed === null ? null : new Date(data.signed));

			return item;
		}

		static async toModel(viewModel: WorkContractEmploymentModel) {
			let model: WorkContract;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(WorkContract).find(viewModel.id)
			} else {
				model = new WorkContract();
			}
			
			"offer" in viewModel && (model.offer.id = viewModel.offer ? viewModel.offer.id : null);
			"canceled" in viewModel && (model.canceled = viewModel.canceled === null ? null : new Date(viewModel.canceled));
			"dailySalary" in viewModel && (model.dailySalary = viewModel.dailySalary === null ? null : +viewModel.dailySalary);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"signed" in viewModel && (model.signed = viewModel.signed === null ? null : new Date(viewModel.signed));

			return model;
		}
	},
	[BoroughBoundarySummaryModel.name]: class ComposedBoroughBoundarySummaryModel extends BoroughBoundarySummaryModel {
		async map() {
			return {
				changeComment: this.$$model.changeComment,
				created: this.$$model.created,
				id: this.$$model.id,
				shape: this.$$model.shape
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				changeComment: true,
				created: true,
				id: true,
				shape: true
			};
		};

		static toViewModel(data) {
			const item = new BoroughBoundarySummaryModel(null);
			"changeComment" in data && (item.changeComment = data.changeComment === null ? null : `${data.changeComment}`);
			"created" in data && (item.created = data.created === null ? null : new Date(data.created));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"shape" in data && (item.shape = data.shape === null ? null : `${data.shape}`);

			return item;
		}

		static async toModel(viewModel: BoroughBoundarySummaryModel) {
			let model: BoroughBoundary;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(BoroughBoundary).find(viewModel.id)
			} else {
				model = new BoroughBoundary();
			}
			
			"changeComment" in viewModel && (model.changeComment = viewModel.changeComment === null ? null : `${viewModel.changeComment}`);
			"created" in viewModel && (model.created = viewModel.created === null ? null : new Date(viewModel.created));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"shape" in viewModel && (model.shape = viewModel.shape === null ? null : `${viewModel.shape}`);

			return model;
		}
	},
	[EpochViewModel.name]: class ComposedEpochViewModel extends EpochViewModel {
		async map() {
			return {
				description: this.$$model.description,
				end: this.$$model.end,
				id: this.$$model.id,
				name: this.$$model.name,
				offset: this.$$model.offset,
				rate: this.$$model.rate,
				start: this.$$model.start
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				description: true,
				end: true,
				id: true,
				name: true,
				offset: true,
				rate: true,
				start: true
			};
		};

		static toViewModel(data) {
			const item = new EpochViewModel(null);
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"end" in data && (item.end = data.end === null ? null : new Date(data.end));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"offset" in data && (item.offset = data.offset === null ? null : +data.offset);
			"rate" in data && (item.rate = data.rate === null ? null : +data.rate);
			"start" in data && (item.start = data.start === null ? null : new Date(data.start));

			return item;
		}

		static async toModel(viewModel: EpochViewModel) {
			let model: Epoch;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Epoch).find(viewModel.id)
			} else {
				model = new Epoch();
			}
			
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"end" in viewModel && (model.end = viewModel.end === null ? null : new Date(viewModel.end));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"offset" in viewModel && (model.offset = viewModel.offset === null ? null : +viewModel.offset);
			"rate" in viewModel && (model.rate = viewModel.rate === null ? null : +viewModel.rate);
			"start" in viewModel && (model.start = viewModel.start === null ? null : new Date(viewModel.start));

			return model;
		}
	},
	[ItemContextViewModel.name]: class ComposedItemContextViewModel extends ItemContextViewModel {
		async map() {
			return {
				links: (await this.$$model.links.includeTree(ViewModel.mappings[ItemContextLinkViewModel.name].items).toArray()).map(item => new ItemContextLinkViewModel(item)),
				id: this.$$model.id,
				itemId: this.$$model.itemId,
				name: this.$$model.name,
				summary: this.$$model.summary,
				tagline: this.$$model.tagline,
				updated: this.$$model.updated
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get links() {
					return ViewModel.mappings[ItemContextLinkViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "links-ItemContextViewModel"]
					);
				},
				id: true,
				itemId: true,
				name: true,
				summary: true,
				tagline: true,
				updated: true
			};
		};

		static toViewModel(data) {
			const item = new ItemContextViewModel(null);
			"links" in data && (item.links = data.links && [...data.links].map(i => ViewModel.mappings[ItemContextLinkViewModel.name].toViewModel(i)));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"itemId" in data && (item.itemId = data.itemId === null ? null : `${data.itemId}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"summary" in data && (item.summary = data.summary === null ? null : `${data.summary}`);
			"tagline" in data && (item.tagline = data.tagline === null ? null : `${data.tagline}`);
			"updated" in data && (item.updated = data.updated === null ? null : new Date(data.updated));

			return item;
		}

		static async toModel(viewModel: ItemContextViewModel) {
			let model: ItemContext;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ItemContext).find(viewModel.id)
			} else {
				model = new ItemContext();
			}
			
			"links" in viewModel && (null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"itemId" in viewModel && (model.itemId = viewModel.itemId === null ? null : `${viewModel.itemId}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"summary" in viewModel && (model.summary = viewModel.summary === null ? null : `${viewModel.summary}`);
			"tagline" in viewModel && (model.tagline = viewModel.tagline === null ? null : `${viewModel.tagline}`);
			"updated" in viewModel && (model.updated = viewModel.updated === null ? null : new Date(viewModel.updated));

			return model;
		}
	},
	[ItemContextBacklinkViewModel.name]: class ComposedItemContextBacklinkViewModel extends ItemContextBacklinkViewModel {
		async map() {
			return {
				source: new ItemContextSummaryModel(await BaseServer.unwrap(this.$$model.source)),
				target: new ItemContextSummaryModel(await BaseServer.unwrap(this.$$model.target)),
				connection: this.$$model.connection,
				id: this.$$model.id
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get source() {
					return ViewModel.mappings[ItemContextSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "source-ItemContextBacklinkViewModel"]
					);
				},
				get target() {
					return ViewModel.mappings[ItemContextSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "target-ItemContextBacklinkViewModel"]
					);
				},
				connection: true,
				id: true
			};
		};

		static toViewModel(data) {
			const item = new ItemContextBacklinkViewModel(null);
			"source" in data && (item.source = data.source && ViewModel.mappings[ItemContextSummaryModel.name].toViewModel(data.source));
			"target" in data && (item.target = data.target && ViewModel.mappings[ItemContextSummaryModel.name].toViewModel(data.target));
			"connection" in data && (item.connection = data.connection === null ? null : `${data.connection}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);

			return item;
		}

		static async toModel(viewModel: ItemContextBacklinkViewModel) {
			let model: ItemContextLink;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(ItemContextLink).find(viewModel.id)
			} else {
				model = new ItemContextLink();
			}
			
			"source" in viewModel && (model.source.id = viewModel.source ? viewModel.source.id : null);
			"target" in viewModel && (model.target.id = viewModel.target ? viewModel.target.id : null);
			"connection" in viewModel && (model.connection = viewModel.connection === null ? null : `${viewModel.connection}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);

			return model;
		}
	},
	[LawHouseSessionViewModel.name]: class ComposedLawHouseSessionViewModel extends LawHouseSessionViewModel {
		async map() {
			return {
				scope: new DistrictViewModel(await BaseServer.unwrap(this.$$model.scope)),
				protocol: (await this.$$model.protocol.includeTree(ViewModel.mappings[LawHouseSessionProtocolViewModel.name].items).toArray()).map(item => new LawHouseSessionProtocolViewModel(item)),
				sessionaries: (await this.$$model.sessionaries.includeTree(ViewModel.mappings[LawHouseSessionaryViewModel.name].items).toArray()).map(item => new LawHouseSessionaryViewModel(item)),
				ended: this.$$model.ended,
				id: this.$$model.id,
				started: this.$$model.started
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get scope() {
					return ViewModel.mappings[DistrictViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "scope-LawHouseSessionViewModel"]
					);
				},
				get protocol() {
					return ViewModel.mappings[LawHouseSessionProtocolViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "protocol-LawHouseSessionViewModel"]
					);
				},
				get sessionaries() {
					return ViewModel.mappings[LawHouseSessionaryViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "sessionaries-LawHouseSessionViewModel"]
					);
				},
				ended: true,
				id: true,
				started: true
			};
		};

		static toViewModel(data) {
			const item = new LawHouseSessionViewModel(null);
			"scope" in data && (item.scope = data.scope && ViewModel.mappings[DistrictViewModel.name].toViewModel(data.scope));
			"protocol" in data && (item.protocol = data.protocol && [...data.protocol].map(i => ViewModel.mappings[LawHouseSessionProtocolViewModel.name].toViewModel(i)));
			"sessionaries" in data && (item.sessionaries = data.sessionaries && [...data.sessionaries].map(i => ViewModel.mappings[LawHouseSessionaryViewModel.name].toViewModel(i)));
			"ended" in data && (item.ended = data.ended === null ? null : new Date(data.ended));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"started" in data && (item.started = data.started === null ? null : new Date(data.started));

			return item;
		}

		static async toModel(viewModel: LawHouseSessionViewModel) {
			let model: LawHouseSession;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(LawHouseSession).find(viewModel.id)
			} else {
				model = new LawHouseSession();
			}
			
			"scope" in viewModel && (model.scope.id = viewModel.scope ? viewModel.scope.id : null);
			"protocol" in viewModel && (null);
			"sessionaries" in viewModel && (null);
			"ended" in viewModel && (model.ended = viewModel.ended === null ? null : new Date(viewModel.ended));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"started" in viewModel && (model.started = viewModel.started === null ? null : new Date(viewModel.started));

			return model;
		}
	},
	[CommodityAskViewModel.name]: class ComposedCommodityAskViewModel extends CommodityAskViewModel {
		async map() {
			return {
				asker: new LegalEntityViewModel(await BaseServer.unwrap(this.$$model.asker)),
				id: this.$$model.id,
				posted: this.$$model.posted,
				price: this.$$model.price,
				quantity: this.$$model.quantity
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get asker() {
					return ViewModel.mappings[LegalEntityViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "asker-CommodityAskViewModel"]
					);
				},
				id: true,
				posted: true,
				price: true,
				quantity: true
			};
		};

		static toViewModel(data) {
			const item = new CommodityAskViewModel(null);
			"asker" in data && (item.asker = data.asker && ViewModel.mappings[LegalEntityViewModel.name].toViewModel(data.asker));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"posted" in data && (item.posted = data.posted === null ? null : new Date(data.posted));
			"price" in data && (item.price = data.price === null ? null : +data.price);
			"quantity" in data && (item.quantity = data.quantity === null ? null : +data.quantity);

			return item;
		}

		static async toModel(viewModel: CommodityAskViewModel) {
			let model: TradeAsk;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TradeAsk).find(viewModel.id)
			} else {
				model = new TradeAsk();
			}
			
			"asker" in viewModel && (model.asker.id = viewModel.asker ? viewModel.asker.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"posted" in viewModel && (model.posted = viewModel.posted === null ? null : new Date(viewModel.posted));
			"price" in viewModel && (model.price = viewModel.price === null ? null : +viewModel.price);
			"quantity" in viewModel && (model.quantity = viewModel.quantity === null ? null : +viewModel.quantity);

			return model;
		}
	},
	[TraderAskViewModel.name]: class ComposedTraderAskViewModel extends TraderAskViewModel {
		async map() {
			return {
				commodity: new CommoditySummaryModel(await BaseServer.unwrap(this.$$model.commodity)),
				id: this.$$model.id,
				posted: this.$$model.posted,
				price: this.$$model.price,
				quantity: this.$$model.quantity
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get commodity() {
					return ViewModel.mappings[CommoditySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "commodity-TraderAskViewModel"]
					);
				},
				id: true,
				posted: true,
				price: true,
				quantity: true
			};
		};

		static toViewModel(data) {
			const item = new TraderAskViewModel(null);
			"commodity" in data && (item.commodity = data.commodity && ViewModel.mappings[CommoditySummaryModel.name].toViewModel(data.commodity));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"posted" in data && (item.posted = data.posted === null ? null : new Date(data.posted));
			"price" in data && (item.price = data.price === null ? null : +data.price);
			"quantity" in data && (item.quantity = data.quantity === null ? null : +data.quantity);

			return item;
		}

		static async toModel(viewModel: TraderAskViewModel) {
			let model: TradeAsk;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TradeAsk).find(viewModel.id)
			} else {
				model = new TradeAsk();
			}
			
			"commodity" in viewModel && (model.commodity.id = viewModel.commodity ? viewModel.commodity.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"posted" in viewModel && (model.posted = viewModel.posted === null ? null : new Date(viewModel.posted));
			"price" in viewModel && (model.price = viewModel.price === null ? null : +viewModel.price);
			"quantity" in viewModel && (model.quantity = viewModel.quantity === null ? null : +viewModel.quantity);

			return model;
		}
	},
	[CommodityBidViewModel.name]: class ComposedCommodityBidViewModel extends CommodityBidViewModel {
		async map() {
			return {
				bidder: new LegalEntityViewModel(await BaseServer.unwrap(this.$$model.bidder)),
				id: this.$$model.id,
				posted: this.$$model.posted,
				price: this.$$model.price,
				quantity: this.$$model.quantity
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get bidder() {
					return ViewModel.mappings[LegalEntityViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "bidder-CommodityBidViewModel"]
					);
				},
				id: true,
				posted: true,
				price: true,
				quantity: true
			};
		};

		static toViewModel(data) {
			const item = new CommodityBidViewModel(null);
			"bidder" in data && (item.bidder = data.bidder && ViewModel.mappings[LegalEntityViewModel.name].toViewModel(data.bidder));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"posted" in data && (item.posted = data.posted === null ? null : new Date(data.posted));
			"price" in data && (item.price = data.price === null ? null : +data.price);
			"quantity" in data && (item.quantity = data.quantity === null ? null : +data.quantity);

			return item;
		}

		static async toModel(viewModel: CommodityBidViewModel) {
			let model: TradeBid;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TradeBid).find(viewModel.id)
			} else {
				model = new TradeBid();
			}
			
			"bidder" in viewModel && (model.bidder.id = viewModel.bidder ? viewModel.bidder.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"posted" in viewModel && (model.posted = viewModel.posted === null ? null : new Date(viewModel.posted));
			"price" in viewModel && (model.price = viewModel.price === null ? null : +viewModel.price);
			"quantity" in viewModel && (model.quantity = viewModel.quantity === null ? null : +viewModel.quantity);

			return model;
		}
	},
	[TraderBidViewModel.name]: class ComposedTraderBidViewModel extends TraderBidViewModel {
		async map() {
			return {
				commodity: new CommoditySummaryModel(await BaseServer.unwrap(this.$$model.commodity)),
				id: this.$$model.id,
				posted: this.$$model.posted,
				price: this.$$model.price,
				quantity: this.$$model.quantity
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get commodity() {
					return ViewModel.mappings[CommoditySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "commodity-TraderBidViewModel"]
					);
				},
				id: true,
				posted: true,
				price: true,
				quantity: true
			};
		};

		static toViewModel(data) {
			const item = new TraderBidViewModel(null);
			"commodity" in data && (item.commodity = data.commodity && ViewModel.mappings[CommoditySummaryModel.name].toViewModel(data.commodity));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"posted" in data && (item.posted = data.posted === null ? null : new Date(data.posted));
			"price" in data && (item.price = data.price === null ? null : +data.price);
			"quantity" in data && (item.quantity = data.quantity === null ? null : +data.quantity);

			return item;
		}

		static async toModel(viewModel: TraderBidViewModel) {
			let model: TradeBid;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TradeBid).find(viewModel.id)
			} else {
				model = new TradeBid();
			}
			
			"commodity" in viewModel && (model.commodity.id = viewModel.commodity ? viewModel.commodity.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"posted" in viewModel && (model.posted = viewModel.posted === null ? null : new Date(viewModel.posted));
			"price" in viewModel && (model.price = viewModel.price === null ? null : +viewModel.price);
			"quantity" in viewModel && (model.quantity = viewModel.quantity === null ? null : +viewModel.quantity);

			return model;
		}
	},
	[CommodityViewModel.name]: class ComposedCommodityViewModel extends CommodityViewModel {
		async map() {
			return {
				category: new CommodityCategorySummaryModel(await BaseServer.unwrap(this.$$model.category)),
				asks: (await this.$$model.asks.includeTree(ViewModel.mappings[CommodityAskViewModel.name].items).toArray()).map(item => new CommodityAskViewModel(item)),
				bids: (await this.$$model.bids.includeTree(ViewModel.mappings[CommodityBidViewModel.name].items).toArray()).map(item => new CommodityBidViewModel(item)),
				stockSeedRules: (await this.$$model.stockSeedRules.includeTree(ViewModel.mappings[StockSeedRuleViewModel.name].items).toArray()).map(item => new StockSeedRuleViewModel(item)),
				tradingUnit: new TradingUnitViewModel(await BaseServer.unwrap(this.$$model.tradingUnit)),
				activeResidentialDemandId: this.$$model.activeResidentialDemandId,
				description: this.$$model.description,
				iconId: this.$$model.iconId,
				id: this.$$model.id,
				innovated: this.$$model.innovated,
				name: this.$$model.name,
				symbol: this.$$model.symbol,
				tag: this.$$model.tag,
				tradingUnitCommercialBaseline: this.$$model.tradingUnitCommercialBaseline,
				tradingUnitRetailBaseline: this.$$model.tradingUnitRetailBaseline
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get category() {
					return ViewModel.mappings[CommodityCategorySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "category-CommodityViewModel"]
					);
				},
				get asks() {
					return ViewModel.mappings[CommodityAskViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "asks-CommodityViewModel"]
					);
				},
				get bids() {
					return ViewModel.mappings[CommodityBidViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "bids-CommodityViewModel"]
					);
				},
				get stockSeedRules() {
					return ViewModel.mappings[StockSeedRuleViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "stockSeedRules-CommodityViewModel"]
					);
				},
				get tradingUnit() {
					return ViewModel.mappings[TradingUnitViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "tradingUnit-CommodityViewModel"]
					);
				},
				activeResidentialDemandId: true,
				description: true,
				iconId: true,
				id: true,
				innovated: true,
				name: true,
				symbol: true,
				tag: true,
				tradingUnitCommercialBaseline: true,
				tradingUnitRetailBaseline: true
			};
		};

		static toViewModel(data) {
			const item = new CommodityViewModel(null);
			"category" in data && (item.category = data.category && ViewModel.mappings[CommodityCategorySummaryModel.name].toViewModel(data.category));
			"asks" in data && (item.asks = data.asks && [...data.asks].map(i => ViewModel.mappings[CommodityAskViewModel.name].toViewModel(i)));
			"bids" in data && (item.bids = data.bids && [...data.bids].map(i => ViewModel.mappings[CommodityBidViewModel.name].toViewModel(i)));
			"stockSeedRules" in data && (item.stockSeedRules = data.stockSeedRules && [...data.stockSeedRules].map(i => ViewModel.mappings[StockSeedRuleViewModel.name].toViewModel(i)));
			"tradingUnit" in data && (item.tradingUnit = data.tradingUnit && ViewModel.mappings[TradingUnitViewModel.name].toViewModel(data.tradingUnit));
			"activeResidentialDemandId" in data && (item.activeResidentialDemandId = data.activeResidentialDemandId === null ? null : `${data.activeResidentialDemandId}`);
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"iconId" in data && (item.iconId = data.iconId === null ? null : `${data.iconId}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"innovated" in data && (item.innovated = data.innovated === null ? null : new Date(data.innovated));
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"symbol" in data && (item.symbol = data.symbol === null ? null : `${data.symbol}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);
			"tradingUnitCommercialBaseline" in data && (item.tradingUnitCommercialBaseline = data.tradingUnitCommercialBaseline === null ? null : +data.tradingUnitCommercialBaseline);
			"tradingUnitRetailBaseline" in data && (item.tradingUnitRetailBaseline = data.tradingUnitRetailBaseline === null ? null : +data.tradingUnitRetailBaseline);

			return item;
		}

		static async toModel(viewModel: CommodityViewModel) {
			let model: Commodity;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Commodity).find(viewModel.id)
			} else {
				model = new Commodity();
			}
			
			"category" in viewModel && (model.category.id = viewModel.category ? viewModel.category.id : null);
			"asks" in viewModel && (null);
			"bids" in viewModel && (null);
			"stockSeedRules" in viewModel && (null);
			"tradingUnit" in viewModel && (model.tradingUnit.id = viewModel.tradingUnit ? viewModel.tradingUnit.id : null);
			"activeResidentialDemandId" in viewModel && (model.activeResidentialDemandId = viewModel.activeResidentialDemandId === null ? null : `${viewModel.activeResidentialDemandId}`);
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"iconId" in viewModel && (model.iconId = viewModel.iconId === null ? null : `${viewModel.iconId}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"innovated" in viewModel && (model.innovated = viewModel.innovated === null ? null : new Date(viewModel.innovated));
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"symbol" in viewModel && (model.symbol = viewModel.symbol === null ? null : `${viewModel.symbol}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);
			"tradingUnitCommercialBaseline" in viewModel && (model.tradingUnitCommercialBaseline = viewModel.tradingUnitCommercialBaseline === null ? null : +viewModel.tradingUnitCommercialBaseline);
			"tradingUnitRetailBaseline" in viewModel && (model.tradingUnitRetailBaseline = viewModel.tradingUnitRetailBaseline === null ? null : +viewModel.tradingUnitRetailBaseline);

			return model;
		}
	},
	[MarketCycleViewModel.name]: class ComposedMarketCycleViewModel extends MarketCycleViewModel {
		async map() {
			return {
				closed: this.$$model.closed,
				context: this.$$model.context,
				id: this.$$model.id,
				opened: this.$$model.opened,
				riskAppetite: this.$$model.riskAppetite
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				closed: true,
				context: true,
				id: true,
				opened: true,
				riskAppetite: true
			};
		};

		static toViewModel(data) {
			const item = new MarketCycleViewModel(null);
			"closed" in data && (item.closed = data.closed === null ? null : new Date(data.closed));
			"context" in data && (item.context = data.context === null ? null : `${data.context}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"opened" in data && (item.opened = data.opened === null ? null : new Date(data.opened));
			"riskAppetite" in data && (item.riskAppetite = data.riskAppetite === null ? null : +data.riskAppetite);

			return item;
		}

		static async toModel(viewModel: MarketCycleViewModel) {
			let model: MarketCycle;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(MarketCycle).find(viewModel.id)
			} else {
				model = new MarketCycle();
			}
			
			"closed" in viewModel && (model.closed = viewModel.closed === null ? null : new Date(viewModel.closed));
			"context" in viewModel && (model.context = viewModel.context === null ? null : `${viewModel.context}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"opened" in viewModel && (model.opened = viewModel.opened === null ? null : new Date(viewModel.opened));
			"riskAppetite" in viewModel && (model.riskAppetite = viewModel.riskAppetite === null ? null : +viewModel.riskAppetite);

			return model;
		}
	},
	[MetricViewModel.name]: class ComposedMetricViewModel extends MetricViewModel {
		async map() {
			return {
				description: this.$$model.description,
				id: this.$$model.id,
				name: this.$$model.name,
				tag: this.$$model.tag
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				description: true,
				id: true,
				name: true,
				tag: true
			};
		};

		static toViewModel(data) {
			const item = new MetricViewModel(null);
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);

			return item;
		}

		static async toModel(viewModel: MetricViewModel) {
			let model: Metric;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Metric).find(viewModel.id)
			} else {
				model = new Metric();
			}
			
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);

			return model;
		}
	},
	[MetricListValueViewModel.name]: class ComposedMetricListValueViewModel extends MetricListValueViewModel {
		async map() {
			return {
				metric: new MetricTagViewModel(await BaseServer.unwrap(this.$$model.metric)),
				elapsed: this.$$model.elapsed,
				formatted: this.$$model.formatted,
				id: this.$$model.id,
				updated: this.$$model.updated,
				value: this.$$model.value
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get metric() {
					return ViewModel.mappings[MetricTagViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "metric-MetricListValueViewModel"]
					);
				},
				elapsed: true,
				formatted: true,
				id: true,
				updated: true,
				value: true
			};
		};

		static toViewModel(data) {
			const item = new MetricListValueViewModel(null);
			"metric" in data && (item.metric = data.metric && ViewModel.mappings[MetricTagViewModel.name].toViewModel(data.metric));
			"elapsed" in data && (item.elapsed = data.elapsed === null ? null : +data.elapsed);
			"formatted" in data && (item.formatted = data.formatted === null ? null : `${data.formatted}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"updated" in data && (item.updated = data.updated === null ? null : new Date(data.updated));
			"value" in data && (item.value = data.value === null ? null : +data.value);

			return item;
		}

		static async toModel(viewModel: MetricListValueViewModel) {
			let model: MetricValue;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(MetricValue).find(viewModel.id)
			} else {
				model = new MetricValue();
			}
			
			"metric" in viewModel && (model.metric.id = viewModel.metric ? viewModel.metric.id : null);
			"elapsed" in viewModel && (model.elapsed = viewModel.elapsed === null ? null : +viewModel.elapsed);
			"formatted" in viewModel && (model.formatted = viewModel.formatted === null ? null : `${viewModel.formatted}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"updated" in viewModel && (model.updated = viewModel.updated === null ? null : new Date(viewModel.updated));
			"value" in viewModel && (model.value = viewModel.value === null ? null : +viewModel.value);

			return model;
		}
	},
	[MilitaryUnitViewModel.name]: class ComposedMilitaryUnitViewModel extends MilitaryUnitViewModel {
		async map() {
			return {
				parent: new MilitaryUnitSummaryModel(await BaseServer.unwrap(this.$$model.parent)),
				subunits: (await this.$$model.subunits.includeTree(ViewModel.mappings[MilitaryUnitSummaryModel.name].items).toArray()).map(item => new MilitaryUnitSummaryModel(item)),
				facilities: (await this.$$model.facilities.includeTree(ViewModel.mappings[MilitaryFacilityViewModel.name].items).toArray()).map(item => new MilitaryFacilityViewModel(item)),
				banner: this.$$model.banner,
				code: this.$$model.code,
				created: this.$$model.created,
				description: this.$$model.description,
				disbanded: this.$$model.disbanded,
				id: this.$$model.id,
				name: this.$$model.name,
				parentId: this.$$model.parentId
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get parent() {
					return ViewModel.mappings[MilitaryUnitSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "parent-MilitaryUnitViewModel"]
					);
				},
				get subunits() {
					return ViewModel.mappings[MilitaryUnitSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "subunits-MilitaryUnitViewModel"]
					);
				},
				get facilities() {
					return ViewModel.mappings[MilitaryFacilityViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "facilities-MilitaryUnitViewModel"]
					);
				},
				banner: true,
				code: true,
				created: true,
				description: true,
				disbanded: true,
				id: true,
				name: true,
				parentId: true
			};
		};

		static toViewModel(data) {
			const item = new MilitaryUnitViewModel(null);
			"parent" in data && (item.parent = data.parent && ViewModel.mappings[MilitaryUnitSummaryModel.name].toViewModel(data.parent));
			"subunits" in data && (item.subunits = data.subunits && [...data.subunits].map(i => ViewModel.mappings[MilitaryUnitSummaryModel.name].toViewModel(i)));
			"facilities" in data && (item.facilities = data.facilities && [...data.facilities].map(i => ViewModel.mappings[MilitaryFacilityViewModel.name].toViewModel(i)));
			"banner" in data && (item.banner = data.banner === null ? null : `${data.banner}`);
			"code" in data && (item.code = data.code === null ? null : `${data.code}`);
			"created" in data && (item.created = data.created === null ? null : new Date(data.created));
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"disbanded" in data && (item.disbanded = data.disbanded === null ? null : new Date(data.disbanded));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"parentId" in data && (item.parentId = data.parentId === null ? null : `${data.parentId}`);

			return item;
		}

		static async toModel(viewModel: MilitaryUnitViewModel) {
			let model: MilitaryUnit;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(MilitaryUnit).find(viewModel.id)
			} else {
				model = new MilitaryUnit();
			}
			
			"parent" in viewModel && (model.parent.id = viewModel.parent ? viewModel.parent.id : null);
			"subunits" in viewModel && (null);
			"facilities" in viewModel && (null);
			"banner" in viewModel && (model.banner = viewModel.banner === null ? null : `${viewModel.banner}`);
			"code" in viewModel && (model.code = viewModel.code === null ? null : `${viewModel.code}`);
			"created" in viewModel && (model.created = viewModel.created === null ? null : new Date(viewModel.created));
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"disbanded" in viewModel && (model.disbanded = viewModel.disbanded === null ? null : new Date(viewModel.disbanded));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"parentId" in viewModel && (model.parentId = viewModel.parentId === null ? null : `${viewModel.parentId}`);

			return model;
		}
	},
	[OracleProposalViewModel.name]: class ComposedOracleProposalViewModel extends OracleProposalViewModel {
		async map() {
			return {
				entity: new LegalEntityViewModel(await BaseServer.unwrap(this.$$model.entity)),
				id: this.$$model.id,
				lore: this.$$model.lore
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get entity() {
					return ViewModel.mappings[LegalEntityViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "entity-OracleProposalViewModel"]
					);
				},
				id: true,
				lore: true
			};
		};

		static toViewModel(data) {
			const item = new OracleProposalViewModel(null);
			"entity" in data && (item.entity = data.entity && ViewModel.mappings[LegalEntityViewModel.name].toViewModel(data.entity));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"lore" in data && (item.lore = data.lore === null ? null : `${data.lore}`);

			return item;
		}

		static async toModel(viewModel: OracleProposalViewModel) {
			let model: OracleProposal;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(OracleProposal).find(viewModel.id)
			} else {
				model = new OracleProposal();
			}
			
			"entity" in viewModel && (model.entity.id = viewModel.entity ? viewModel.entity.id : null);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"lore" in viewModel && (model.lore = viewModel.lore === null ? null : `${viewModel.lore}`);

			return model;
		}
	},
	[PlanViewModel.name]: class ComposedPlanViewModel extends PlanViewModel {
		async map() {
			return {
				author: new LegalEntityViewModel(await BaseServer.unwrap(this.$$model.author)),
				shapes: (await this.$$model.shapes.includeTree(ViewModel.mappings[PlanShapeViewModel.name].items).toArray()).map(item => new PlanShapeViewModel(item)),
				description: this.$$model.description,
				id: this.$$model.id,
				name: this.$$model.name,
				tag: this.$$model.tag
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get author() {
					return ViewModel.mappings[LegalEntityViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "author-PlanViewModel"]
					);
				},
				get shapes() {
					return ViewModel.mappings[PlanShapeViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "shapes-PlanViewModel"]
					);
				},
				description: true,
				id: true,
				name: true,
				tag: true
			};
		};

		static toViewModel(data) {
			const item = new PlanViewModel(null);
			"author" in data && (item.author = data.author && ViewModel.mappings[LegalEntityViewModel.name].toViewModel(data.author));
			"shapes" in data && (item.shapes = data.shapes && [...data.shapes].map(i => ViewModel.mappings[PlanShapeViewModel.name].toViewModel(i)));
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);

			return item;
		}

		static async toModel(viewModel: PlanViewModel) {
			let model: Plan;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Plan).find(viewModel.id)
			} else {
				model = new Plan();
			}
			
			"author" in viewModel && (model.author.id = viewModel.author ? viewModel.author.id : null);
			"shapes" in viewModel && (null);
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);

			return model;
		}
	},
	[BuildingSummaryModel.name]: class ComposedBuildingSummaryModel extends BuildingSummaryModel {
		async map() {
			return {
				archived: this.$$model.archived,
				boundary: this.$$model.boundary,
				created: this.$$model.created,
				id: this.$$model.id,
				name: this.$$model.name
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				archived: true,
				boundary: true,
				created: true,
				id: true,
				name: true
			};
		};

		static toViewModel(data) {
			const item = new BuildingSummaryModel(null);
			"archived" in data && (item.archived = data.archived === null ? null : new Date(data.archived));
			"boundary" in data && (item.boundary = data.boundary === null ? null : `${data.boundary}`);
			"created" in data && (item.created = data.created === null ? null : new Date(data.created));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);

			return item;
		}

		static async toModel(viewModel: BuildingSummaryModel) {
			let model: Building;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Building).find(viewModel.id)
			} else {
				model = new Building();
			}
			
			"archived" in viewModel && (model.archived = viewModel.archived === null ? null : new Date(viewModel.archived));
			"boundary" in viewModel && (model.boundary = viewModel.boundary === null ? null : `${viewModel.boundary}`);
			"created" in viewModel && (model.created = viewModel.created === null ? null : new Date(viewModel.created));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);

			return model;
		}
	},
	[PlotBoundarySummaryModel.name]: class ComposedPlotBoundarySummaryModel extends PlotBoundarySummaryModel {
		async map() {
			return {
				changeComment: this.$$model.changeComment,
				created: this.$$model.created,
				id: this.$$model.id,
				shape: this.$$model.shape
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				changeComment: true,
				created: true,
				id: true,
				shape: true
			};
		};

		static toViewModel(data) {
			const item = new PlotBoundarySummaryModel(null);
			"changeComment" in data && (item.changeComment = data.changeComment === null ? null : `${data.changeComment}`);
			"created" in data && (item.created = data.created === null ? null : new Date(data.created));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"shape" in data && (item.shape = data.shape === null ? null : `${data.shape}`);

			return item;
		}

		static async toModel(viewModel: PlotBoundarySummaryModel) {
			let model: PlotBoundary;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(PlotBoundary).find(viewModel.id)
			} else {
				model = new PlotBoundary();
			}
			
			"changeComment" in viewModel && (model.changeComment = viewModel.changeComment === null ? null : `${viewModel.changeComment}`);
			"created" in viewModel && (model.created = viewModel.created === null ? null : new Date(viewModel.created));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"shape" in viewModel && (model.shape = viewModel.shape === null ? null : `${viewModel.shape}`);

			return model;
		}
	},
	[ArticleViewModel.name]: class ComposedArticleViewModel extends ArticleViewModel {
		async map() {
			return {
				images: (await this.$$model.images.includeTree(ViewModel.mappings[ArticleImageViewModel.name].items).toArray()).map(item => new ArticleImageViewModel(item)),
				opinions: (await this.$$model.opinions.includeTree(ViewModel.mappings[ArticleOpinionViewModel.name].items).toArray()).map(item => new ArticleOpinionViewModel(item)),
				oracleProposal: new OracleProposalSummaryModel(await BaseServer.unwrap(this.$$model.oracleProposal)),
				publication: new PublicationSummaryModel(await BaseServer.unwrap(this.$$model.publication)),
				body: this.$$model.body,
				id: this.$$model.id,
				published: this.$$model.published,
				title: this.$$model.title
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get images() {
					return ViewModel.mappings[ArticleImageViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "images-ArticleViewModel"]
					);
				},
				get opinions() {
					return ViewModel.mappings[ArticleOpinionViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "opinions-ArticleViewModel"]
					);
				},
				get oracleProposal() {
					return ViewModel.mappings[OracleProposalSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "oracleProposal-ArticleViewModel"]
					);
				},
				get publication() {
					return ViewModel.mappings[PublicationSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "publication-ArticleViewModel"]
					);
				},
				body: true,
				id: true,
				published: true,
				title: true
			};
		};

		static toViewModel(data) {
			const item = new ArticleViewModel(null);
			"images" in data && (item.images = data.images && [...data.images].map(i => ViewModel.mappings[ArticleImageViewModel.name].toViewModel(i)));
			"opinions" in data && (item.opinions = data.opinions && [...data.opinions].map(i => ViewModel.mappings[ArticleOpinionViewModel.name].toViewModel(i)));
			"oracleProposal" in data && (item.oracleProposal = data.oracleProposal && ViewModel.mappings[OracleProposalSummaryModel.name].toViewModel(data.oracleProposal));
			"publication" in data && (item.publication = data.publication && ViewModel.mappings[PublicationSummaryModel.name].toViewModel(data.publication));
			"body" in data && (item.body = data.body === null ? null : `${data.body}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"published" in data && (item.published = data.published === null ? null : new Date(data.published));
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);

			return item;
		}

		static async toModel(viewModel: ArticleViewModel) {
			let model: Article;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Article).find(viewModel.id)
			} else {
				model = new Article();
			}
			
			"images" in viewModel && (null);
			"opinions" in viewModel && (null);
			"oracleProposal" in viewModel && (model.oracleProposal.id = viewModel.oracleProposal ? viewModel.oracleProposal.id : null);
			"publication" in viewModel && (model.publication.id = viewModel.publication ? viewModel.publication.id : null);
			"body" in viewModel && (model.body = viewModel.body === null ? null : `${viewModel.body}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"published" in viewModel && (model.published = viewModel.published === null ? null : new Date(viewModel.published));
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);

			return model;
		}
	},
	[DraftReviewViewModel.name]: class ComposedDraftReviewViewModel extends DraftReviewViewModel {
		async map() {
			return {
				draftQuestions: (await this.$$model.draftQuestions.includeTree(ViewModel.mappings[DraftQuestionViewModel.name].items).toArray()).map(item => new DraftQuestionViewModel(item)),
				publication: new PublicationSummaryModel(await BaseServer.unwrap(this.$$model.publication)),
				draft: this.$$model.draft,
				id: this.$$model.id,
				interpreted: this.$$model.interpreted,
				published: this.$$model.published,
				title: this.$$model.title
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get draftQuestions() {
					return ViewModel.mappings[DraftQuestionViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "draftQuestions-DraftReviewViewModel"]
					);
				},
				get publication() {
					return ViewModel.mappings[PublicationSummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "publication-DraftReviewViewModel"]
					);
				},
				draft: true,
				id: true,
				interpreted: true,
				published: true,
				title: true
			};
		};

		static toViewModel(data) {
			const item = new DraftReviewViewModel(null);
			"draftQuestions" in data && (item.draftQuestions = data.draftQuestions && [...data.draftQuestions].map(i => ViewModel.mappings[DraftQuestionViewModel.name].toViewModel(i)));
			"publication" in data && (item.publication = data.publication && ViewModel.mappings[PublicationSummaryModel.name].toViewModel(data.publication));
			"draft" in data && (item.draft = data.draft === null ? null : `${data.draft}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"interpreted" in data && (item.interpreted = data.interpreted === null ? null : new Date(data.interpreted));
			"published" in data && (item.published = data.published === null ? null : new Date(data.published));
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);

			return item;
		}

		static async toModel(viewModel: DraftReviewViewModel) {
			let model: Article;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Article).find(viewModel.id)
			} else {
				model = new Article();
			}
			
			"draftQuestions" in viewModel && (null);
			"publication" in viewModel && (model.publication.id = viewModel.publication ? viewModel.publication.id : null);
			"draft" in viewModel && (model.draft = viewModel.draft === null ? null : `${viewModel.draft}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"interpreted" in viewModel && (model.interpreted = viewModel.interpreted === null ? null : new Date(viewModel.interpreted));
			"published" in viewModel && (model.published = viewModel.published === null ? null : new Date(viewModel.published));
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);

			return model;
		}
	},
	[PublicationViewModel.name]: class ComposedPublicationViewModel extends PublicationViewModel {
		async map() {
			return {
				company: new CompanySummaryModel(await BaseServer.unwrap(this.$$model.company)),
				articles: (await this.$$model.articles.includeTree(ViewModel.mappings[ArticlePreviewModel.name].items).toArray()).map(item => new ArticlePreviewModel(item)),
				description: this.$$model.description,
				id: this.$$model.id,
				incorporation: this.$$model.incorporation,
				name: this.$$model.name,
				tag: this.$$model.tag
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get company() {
					return ViewModel.mappings[CompanySummaryModel.name].getPrefetchingProperties(
						level,
						[...parents, "company-PublicationViewModel"]
					);
				},
				get articles() {
					return ViewModel.mappings[ArticlePreviewModel.name].getPrefetchingProperties(
						level,
						[...parents, "articles-PublicationViewModel"]
					);
				},
				description: true,
				id: true,
				incorporation: true,
				name: true,
				tag: true
			};
		};

		static toViewModel(data) {
			const item = new PublicationViewModel(null);
			"company" in data && (item.company = data.company && ViewModel.mappings[CompanySummaryModel.name].toViewModel(data.company));
			"articles" in data && (item.articles = data.articles && [...data.articles].map(i => ViewModel.mappings[ArticlePreviewModel.name].toViewModel(i)));
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"incorporation" in data && (item.incorporation = data.incorporation === null ? null : new Date(data.incorporation));
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"tag" in data && (item.tag = data.tag === null ? null : `${data.tag}`);

			return item;
		}

		static async toModel(viewModel: PublicationViewModel) {
			let model: Publication;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Publication).find(viewModel.id)
			} else {
				model = new Publication();
			}
			
			"company" in viewModel && (model.company.id = viewModel.company ? viewModel.company.id : null);
			"articles" in viewModel && (null);
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"incorporation" in viewModel && (model.incorporation = viewModel.incorporation === null ? null : new Date(viewModel.incorporation));
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"tag" in viewModel && (model.tag = viewModel.tag === null ? null : `${viewModel.tag}`);

			return model;
		}
	},
	[ValuationViewModel.name]: class ComposedValuationViewModel extends ValuationViewModel {
		async map() {
			return {
				issuer: new LegalEntityViewModel(await BaseServer.unwrap(this.$$model.issuer)),
				description: this.$$model.description,
				estimated: this.$$model.estimated,
				id: this.$$model.id,
				item: this.$$model.item,
				price: this.$$model.price
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get issuer() {
					return ViewModel.mappings[LegalEntityViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "issuer-ValuationViewModel"]
					);
				},
				description: true,
				estimated: true,
				id: true,
				item: true,
				price: true
			};
		};

		static toViewModel(data) {
			const item = new ValuationViewModel(null);
			"issuer" in data && (item.issuer = data.issuer && ViewModel.mappings[LegalEntityViewModel.name].toViewModel(data.issuer));
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"estimated" in data && (item.estimated = data.estimated === null ? null : new Date(data.estimated));
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"item" in data && (item.item = data.item === null ? null : `${data.item}`);
			"price" in data && (item.price = data.price === null ? null : +data.price);

			return item;
		}

		static async toModel(viewModel: ValuationViewModel) {
			let model: Valuation;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Valuation).find(viewModel.id)
			} else {
				model = new Valuation();
			}
			
			"issuer" in viewModel && (model.issuer.id = viewModel.issuer ? viewModel.issuer.id : null);
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"estimated" in viewModel && (model.estimated = viewModel.estimated === null ? null : new Date(viewModel.estimated));
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"item" in viewModel && (model.item = viewModel.item === null ? null : `${viewModel.item}`);
			"price" in viewModel && (model.price = viewModel.price === null ? null : +viewModel.price);

			return model;
		}
	},
	[TrainRouteViewModel.name]: class ComposedTrainRouteViewModel extends TrainRouteViewModel {
		async map() {
			return {
				activePath: new TrainRoutePathViewModel(await BaseServer.unwrap(this.$$model.activePath)),
				class: new TrainRouteClassViewModel(await BaseServer.unwrap(this.$$model.class)),
				operator: new LegalEntityViewModel(await BaseServer.unwrap(this.$$model.operator)),
				stops: (await this.$$model.stops.includeTree(ViewModel.mappings[TrainStopViewModel.name].items).toArray()).map(item => new TrainStopViewModel(item)),
				closed: this.$$model.closed,
				code: this.$$model.code,
				color: this.$$model.color,
				description: this.$$model.description,
				id: this.$$model.id,
				looping: this.$$model.looping,
				name: this.$$model.name,
				opened: this.$$model.opened,
				textColor: this.$$model.textColor
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				get activePath() {
					return ViewModel.mappings[TrainRoutePathViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "activePath-TrainRouteViewModel"]
					);
				},
				get class() {
					return ViewModel.mappings[TrainRouteClassViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "class-TrainRouteViewModel"]
					);
				},
				get operator() {
					return ViewModel.mappings[LegalEntityViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "operator-TrainRouteViewModel"]
					);
				},
				get stops() {
					return ViewModel.mappings[TrainStopViewModel.name].getPrefetchingProperties(
						level,
						[...parents, "stops-TrainRouteViewModel"]
					);
				},
				closed: true,
				code: true,
				color: true,
				description: true,
				id: true,
				looping: true,
				name: true,
				opened: true,
				textColor: true
			};
		};

		static toViewModel(data) {
			const item = new TrainRouteViewModel(null);
			"activePath" in data && (item.activePath = data.activePath && ViewModel.mappings[TrainRoutePathViewModel.name].toViewModel(data.activePath));
			"class" in data && (item.class = data.class && ViewModel.mappings[TrainRouteClassViewModel.name].toViewModel(data.class));
			"operator" in data && (item.operator = data.operator && ViewModel.mappings[LegalEntityViewModel.name].toViewModel(data.operator));
			"stops" in data && (item.stops = data.stops && [...data.stops].map(i => ViewModel.mappings[TrainStopViewModel.name].toViewModel(i)));
			"closed" in data && (item.closed = data.closed === null ? null : new Date(data.closed));
			"code" in data && (item.code = data.code === null ? null : `${data.code}`);
			"color" in data && (item.color = data.color === null ? null : `${data.color}`);
			"description" in data && (item.description = data.description === null ? null : `${data.description}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"looping" in data && (item.looping = !!data.looping);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"opened" in data && (item.opened = data.opened === null ? null : new Date(data.opened));
			"textColor" in data && (item.textColor = data.textColor === null ? null : `${data.textColor}`);

			return item;
		}

		static async toModel(viewModel: TrainRouteViewModel) {
			let model: TrainRoute;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(TrainRoute).find(viewModel.id)
			} else {
				model = new TrainRoute();
			}
			
			"activePath" in viewModel && (model.activePath.id = viewModel.activePath ? viewModel.activePath.id : null);
			"class" in viewModel && (model.class.id = viewModel.class ? viewModel.class.id : null);
			"operator" in viewModel && (model.operator.id = viewModel.operator ? viewModel.operator.id : null);
			"stops" in viewModel && (null);
			"closed" in viewModel && (model.closed = viewModel.closed === null ? null : new Date(viewModel.closed));
			"code" in viewModel && (model.code = viewModel.code === null ? null : `${viewModel.code}`);
			"color" in viewModel && (model.color = viewModel.color === null ? null : `${viewModel.color}`);
			"description" in viewModel && (model.description = viewModel.description === null ? null : `${viewModel.description}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"looping" in viewModel && (model.looping = !!viewModel.looping);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"opened" in viewModel && (model.opened = viewModel.opened === null ? null : new Date(viewModel.opened));
			"textColor" in viewModel && (model.textColor = viewModel.textColor === null ? null : `${viewModel.textColor}`);

			return model;
		}
	},
	[DistrictViewModel.name]: class ComposedDistrictViewModel extends DistrictViewModel {
		async map() {
			return {
				id: this.$$model.id,
				includeInMinimap: this.$$model.includeInMinimap,
				name: this.$$model.name,
				parentId: this.$$model.parentId
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				id: true,
				includeInMinimap: true,
				name: true,
				parentId: true
			};
		};

		static toViewModel(data) {
			const item = new DistrictViewModel(null);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"includeInMinimap" in data && (item.includeInMinimap = !!data.includeInMinimap);
			"name" in data && (item.name = data.name === null ? null : `${data.name}`);
			"parentId" in data && (item.parentId = data.parentId === null ? null : `${data.parentId}`);

			return item;
		}

		static async toModel(viewModel: DistrictViewModel) {
			let model: District;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(District).find(viewModel.id)
			} else {
				model = new District();
			}
			
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"includeInMinimap" in viewModel && (model.includeInMinimap = !!viewModel.includeInMinimap);
			"name" in viewModel && (model.name = viewModel.name === null ? null : `${viewModel.name}`);
			"parentId" in viewModel && (model.parentId = viewModel.parentId === null ? null : `${viewModel.parentId}`);

			return model;
		}
	},
	[LoreViewModel.name]: class ComposedLoreViewModel extends LoreViewModel {
		async map() {
			return {
				context: this.$$model.context,
				facts: this.$$model.facts,
				id: this.$$model.id,
				source: this.$$model.source,
				timestamp: this.$$model.timestamp,
				title: this.$$model.title
			}
		};

		static get items() {
			return this.getPrefetchingProperties(ViewModel.maximumPrefetchingRecursionDepth, []);
		}

		static getPrefetchingProperties(level: number, parents: string[]) {
			let repeats = false;

			for (let size = 1; size <= parents.length / 2; size++) {
				if (!repeats) {
					for (let index = 0; index < parents.length; index++) {
						if (parents[parents.length - 1 - index] == parents[parents.length - 1 - index - size]) {
							repeats = true;
						}
					}
				}
			}

			if (repeats) {
				level--;
			}

			if (!level) {
				return {};
			}

			return {
				context: true,
				facts: true,
				id: true,
				source: true,
				timestamp: true,
				title: true
			};
		};

		static toViewModel(data) {
			const item = new LoreViewModel(null);
			"context" in data && (item.context = data.context === null ? null : `${data.context}`);
			"facts" in data && (item.facts = data.facts === null ? null : `${data.facts}`);
			"id" in data && (item.id = data.id === null ? null : `${data.id}`);
			"source" in data && (item.source = data.source === null ? null : `${data.source}`);
			"timestamp" in data && (item.timestamp = data.timestamp === null ? null : new Date(data.timestamp));
			"title" in data && (item.title = data.title === null ? null : `${data.title}`);

			return item;
		}

		static async toModel(viewModel: LoreViewModel) {
			let model: Lore;
			
			if (viewModel.id) {
				model = await ViewModel.globalFetchingContext.findSet(Lore).find(viewModel.id)
			} else {
				model = new Lore();
			}
			
			"context" in viewModel && (model.context = viewModel.context === null ? null : `${viewModel.context}`);
			"facts" in viewModel && (model.facts = viewModel.facts === null ? null : `${viewModel.facts}`);
			"id" in viewModel && (model.id = viewModel.id === null ? null : `${viewModel.id}`);
			"source" in viewModel && (model.source = viewModel.source === null ? null : `${viewModel.source}`);
			"timestamp" in viewModel && (model.timestamp = viewModel.timestamp === null ? null : new Date(viewModel.timestamp));
			"title" in viewModel && (model.title = viewModel.title === null ? null : `${viewModel.title}`);

			return model;
		}
	}
};