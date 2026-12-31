import { Entity, DbSet, RunContext, QueryUUID, QueryProxy, QueryString, QueryJSON, QueryTimeStamp, QueryNumber, QueryTime, QueryDate, QueryBoolean, QueryBuffer, QueryEnum, ForeignReference, PrimaryReference, View, ViewSet } from 'vlquery';

export class StockSeedRuleProperty extends QueryEnum {
	static readonly quality = "quality";
	static readonly quantity = "quantity";
}

export class MapType extends QueryEnum {
	static readonly night = "night";
	static readonly overworld = "overworld";
}

export class StockSeedRuleOperation extends QueryEnum {
	static readonly add = "add";
	static readonly apply = "apply";
	static readonly subtract = "subtract";
}

export class CompanyType extends QueryEnum {
	static readonly company = "company";
	static readonly department = "department";
	static readonly governmentCompany = "government_company";
	static readonly guild = "guild";
	static readonly nonProfit = "non_profit";
}

export class ItemContextLinkRank extends QueryEnum {
	static readonly far = "far";
	static readonly near = "near";
	static readonly primary = "primary";
}

export class ResidentialDemandRuleProperty extends QueryEnum {
	static readonly quality = "quality";
	static readonly quantity = "quantity";
}

export class ResidentialDemandRuleOperation extends QueryEnum {
	static readonly add = "add";
	static readonly apply = "apply";
	static readonly subtract = "subtract";
}

export class ArticleQueryProxy extends QueryProxy {
	get marketCycle(): Partial<MarketCycleQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get oracleProposal(): Partial<OracleProposalQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get publication(): Partial<PublicationQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get body(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get draft(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get draftSubmitted(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get generatedSummary(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get interpreted(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get marketCycleId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get oracleProposalId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get publicationId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get published(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get title(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Article extends Entity<ArticleQueryProxy> {
	draftQuestions: PrimaryReference<ArticleDraftQuestion, ArticleDraftQuestionQueryProxy>;
		images: PrimaryReference<ArticleImage, ArticleImageQueryProxy>;
		opinions: PrimaryReference<ArticleOpinion, ArticleOpinionQueryProxy>;
		references: PrimaryReference<ArticleReference, ArticleReferenceQueryProxy>;
		get marketCycle(): Partial<ForeignReference<MarketCycle>> { return this.$marketCycle; }
	get oracleProposal(): Partial<ForeignReference<OracleProposal>> { return this.$oracleProposal; }
	get publication(): Partial<ForeignReference<Publication>> { return this.$publication; }
	body: string;
	draft: string;
	draftSubmitted: Date;
	generatedSummary: string;
	declare id: string;
	interpreted: Date;
	marketCycleId: string;
	oracleProposalId: string;
	publicationId: string;
	published: Date;
	title: string;
	
	$$meta = {
		source: "article",
		columns: {
			body: { type: "text", name: "body" },
			draft: { type: "text", name: "draft" },
			draftSubmitted: { type: "timestamp", name: "draft_submitted" },
			generatedSummary: { type: "text", name: "generated_summary" },
			id: { type: "uuid", name: "id" },
			interpreted: { type: "timestamp", name: "interpreted" },
			marketCycleId: { type: "uuid", name: "market_cycle_id" },
			oracleProposalId: { type: "uuid", name: "oracle_proposal_id" },
			publicationId: { type: "uuid", name: "publication_id" },
			published: { type: "timestamp", name: "published" },
			title: { type: "text", name: "title" }
		},
		get set(): DbSet<Article, ArticleQueryProxy> { 
			return new DbSet<Article, ArticleQueryProxy>(Article, null);
		}
	};
	
	constructor() {
		super();
		
		this.draftQuestions = new PrimaryReference<ArticleDraftQuestion, ArticleDraftQuestionQueryProxy>(this, "articleId", ArticleDraftQuestion);
		this.images = new PrimaryReference<ArticleImage, ArticleImageQueryProxy>(this, "articleId", ArticleImage);
		this.opinions = new PrimaryReference<ArticleOpinion, ArticleOpinionQueryProxy>(this, "articleId", ArticleOpinion);
		this.references = new PrimaryReference<ArticleReference, ArticleReferenceQueryProxy>(this, "articleId", ArticleReference);
		this.$marketCycle = new ForeignReference<MarketCycle>(this, "marketCycleId", MarketCycle);
	this.$oracleProposal = new ForeignReference<OracleProposal>(this, "oracleProposalId", OracleProposal);
	this.$publication = new ForeignReference<Publication>(this, "publicationId", Publication);
	}
	
	private $marketCycle: ForeignReference<MarketCycle>;

	set marketCycle(value: Partial<ForeignReference<MarketCycle>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.marketCycleId = value.id as string;
		} else {
			this.marketCycleId = null;
		}
	}

	private $oracleProposal: ForeignReference<OracleProposal>;

	set oracleProposal(value: Partial<ForeignReference<OracleProposal>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.oracleProposalId = value.id as string;
		} else {
			this.oracleProposalId = null;
		}
	}

	private $publication: ForeignReference<Publication>;

	set publication(value: Partial<ForeignReference<Publication>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.publicationId = value.id as string;
		} else {
			this.publicationId = null;
		}
	}

	
}
			
export class ArticleDraftAnswerQueryProxy extends QueryProxy {
	get question(): Partial<ArticleDraftQuestionQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get content(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get orderIndex(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get questionId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ArticleDraftAnswer extends Entity<ArticleDraftAnswerQueryProxy> {
	selectedInQuestions: PrimaryReference<ArticleDraftQuestion, ArticleDraftQuestionQueryProxy>;
		get question(): Partial<ForeignReference<ArticleDraftQuestion>> { return this.$question; }
	content: string;
	declare id: string;
	orderIndex: number;
	questionId: string;
	
	$$meta = {
		source: "article_draft_answer",
		columns: {
			content: { type: "text", name: "content" },
			id: { type: "uuid", name: "id" },
			orderIndex: { type: "int4", name: "order_index" },
			questionId: { type: "uuid", name: "question_id" }
		},
		get set(): DbSet<ArticleDraftAnswer, ArticleDraftAnswerQueryProxy> { 
			return new DbSet<ArticleDraftAnswer, ArticleDraftAnswerQueryProxy>(ArticleDraftAnswer, null);
		}
	};
	
	constructor() {
		super();
		
		this.selectedInQuestions = new PrimaryReference<ArticleDraftQuestion, ArticleDraftQuestionQueryProxy>(this, "answerId", ArticleDraftQuestion);
		this.$question = new ForeignReference<ArticleDraftQuestion>(this, "questionId", ArticleDraftQuestion);
	}
	
	private $question: ForeignReference<ArticleDraftQuestion>;

	set question(value: Partial<ForeignReference<ArticleDraftQuestion>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.questionId = value.id as string;
		} else {
			this.questionId = null;
		}
	}

	
}
			
export class ArticleDraftQuestionQueryProxy extends QueryProxy {
	get answer(): Partial<ArticleDraftAnswerQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get article(): Partial<ArticleQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get answerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get articleId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get detail(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get orderIndex(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get question(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ArticleDraftQuestion extends Entity<ArticleDraftQuestionQueryProxy> {
	get answer(): Partial<ForeignReference<ArticleDraftAnswer>> { return this.$answer; }
	get article(): Partial<ForeignReference<Article>> { return this.$article; }
	answers: PrimaryReference<ArticleDraftAnswer, ArticleDraftAnswerQueryProxy>;
		answerId: string;
	articleId: string;
	detail: string;
	declare id: string;
	orderIndex: number;
	question: string;
	
	$$meta = {
		source: "article_draft_question",
		columns: {
			answerId: { type: "uuid", name: "answer_id" },
			articleId: { type: "uuid", name: "article_id" },
			detail: { type: "text", name: "detail" },
			id: { type: "uuid", name: "id" },
			orderIndex: { type: "int4", name: "order_index" },
			question: { type: "text", name: "question" }
		},
		get set(): DbSet<ArticleDraftQuestion, ArticleDraftQuestionQueryProxy> { 
			return new DbSet<ArticleDraftQuestion, ArticleDraftQuestionQueryProxy>(ArticleDraftQuestion, null);
		}
	};
	
	constructor() {
		super();
		
		this.$answer = new ForeignReference<ArticleDraftAnswer>(this, "answerId", ArticleDraftAnswer);
	this.$article = new ForeignReference<Article>(this, "articleId", Article);
	this.answers = new PrimaryReference<ArticleDraftAnswer, ArticleDraftAnswerQueryProxy>(this, "questionId", ArticleDraftAnswer);
	}
	
	private $answer: ForeignReference<ArticleDraftAnswer>;

	set answer(value: Partial<ForeignReference<ArticleDraftAnswer>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.answerId = value.id as string;
		} else {
			this.answerId = null;
		}
	}

	private $article: ForeignReference<Article>;

	set article(value: Partial<ForeignReference<Article>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.articleId = value.id as string;
		} else {
			this.articleId = null;
		}
	}

	
}
			
export class ArticleImageQueryProxy extends QueryProxy {
	get article(): Partial<ArticleQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get articleId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get caption(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get data(): Partial<QueryBuffer> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ArticleImage extends Entity<ArticleImageQueryProxy> {
	get article(): Partial<ForeignReference<Article>> { return this.$article; }
	articleId: string;
	caption: string;
	data: Buffer;
	declare id: string;
	
	$$meta = {
		source: "article_image",
		columns: {
			articleId: { type: "uuid", name: "article_id" },
			caption: { type: "text", name: "caption" },
			data: { type: "bytea", name: "data" },
			id: { type: "uuid", name: "id" }
		},
		get set(): DbSet<ArticleImage, ArticleImageQueryProxy> { 
			return new DbSet<ArticleImage, ArticleImageQueryProxy>(ArticleImage, null);
		}
	};
	
	constructor() {
		super();
		
		this.$article = new ForeignReference<Article>(this, "articleId", Article);
	}
	
	private $article: ForeignReference<Article>;

	set article(value: Partial<ForeignReference<Article>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.articleId = value.id as string;
		} else {
			this.articleId = null;
		}
	}

	
}
			
export class ArticleOpinionQueryProxy extends QueryProxy {
	get article(): Partial<ArticleQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get author(): Partial<ResidentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get articleId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get authorId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get comment(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commented(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ArticleOpinion extends Entity<ArticleOpinionQueryProxy> {
	get article(): Partial<ForeignReference<Article>> { return this.$article; }
	get author(): Partial<ForeignReference<Resident>> { return this.$author; }
	articleId: string;
	authorId: string;
	comment: string;
	commented: Date;
	declare id: string;
	
	$$meta = {
		source: "article_opinion",
		columns: {
			articleId: { type: "uuid", name: "article_id" },
			authorId: { type: "uuid", name: "author_id" },
			comment: { type: "text", name: "comment" },
			commented: { type: "timestamp", name: "commented" },
			id: { type: "uuid", name: "id" }
		},
		get set(): DbSet<ArticleOpinion, ArticleOpinionQueryProxy> { 
			return new DbSet<ArticleOpinion, ArticleOpinionQueryProxy>(ArticleOpinion, null);
		}
	};
	
	constructor() {
		super();
		
		this.$article = new ForeignReference<Article>(this, "articleId", Article);
	this.$author = new ForeignReference<Resident>(this, "authorId", Resident);
	}
	
	private $article: ForeignReference<Article>;

	set article(value: Partial<ForeignReference<Article>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.articleId = value.id as string;
		} else {
			this.articleId = null;
		}
	}

	private $author: ForeignReference<Resident>;

	set author(value: Partial<ForeignReference<Resident>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.authorId = value.id as string;
		} else {
			this.authorId = null;
		}
	}

	
}
			
export class ArticleReferenceQueryProxy extends QueryProxy {
	get article(): Partial<ArticleQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get articleId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get itemId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get type(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ArticleReference extends Entity<ArticleReferenceQueryProxy> {
	get article(): Partial<ForeignReference<Article>> { return this.$article; }
	articleId: string;
	declare id: string;
	itemId: string;
	type: string;
	
	$$meta = {
		source: "article_reference",
		columns: {
			articleId: { type: "uuid", name: "article_id" },
			id: { type: "uuid", name: "id" },
			itemId: { type: "uuid", name: "item_id" },
			type: { type: "text", name: "type" }
		},
		get set(): DbSet<ArticleReference, ArticleReferenceQueryProxy> { 
			return new DbSet<ArticleReference, ArticleReferenceQueryProxy>(ArticleReference, null);
		}
	};
	
	constructor() {
		super();
		
		this.$article = new ForeignReference<Article>(this, "articleId", Article);
	}
	
	private $article: ForeignReference<Article>;

	set article(value: Partial<ForeignReference<Article>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.articleId = value.id as string;
		} else {
			this.articleId = null;
		}
	}

	
}
			
export class BillQueryProxy extends QueryProxy {
	get scope(): Partial<DistrictQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get certified(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get mailed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get pro(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get scopeId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get summary(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get title(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Bill extends Entity<BillQueryProxy> {
	honestiums: PrimaryReference<BillHonestium, BillHonestiumQueryProxy>;
		votes: PrimaryReference<Vote, VoteQueryProxy>;
		get scope(): Partial<ForeignReference<District>> { return this.$scope; }
	certified: Date;
	created: Date;
	description: string;
	declare id: string;
	mailed: Date;
	pro: boolean;
	scopeId: string;
	summary: string;
	tag: string;
	title: string;
	
	$$meta = {
		source: "bill",
		columns: {
			certified: { type: "timestamp", name: "certified" },
			created: { type: "timestamp", name: "created" },
			description: { type: "text", name: "description" },
			id: { type: "uuid", name: "id" },
			mailed: { type: "timestamp", name: "mailed" },
			pro: { type: "bool", name: "pro" },
			scopeId: { type: "uuid", name: "scope_id" },
			summary: { type: "text", name: "summary" },
			tag: { type: "text", name: "tag" },
			title: { type: "text", name: "title" }
		},
		get set(): DbSet<Bill, BillQueryProxy> { 
			return new DbSet<Bill, BillQueryProxy>(Bill, null);
		}
	};
	
	constructor() {
		super();
		
		this.honestiums = new PrimaryReference<BillHonestium, BillHonestiumQueryProxy>(this, "billId", BillHonestium);
		this.votes = new PrimaryReference<Vote, VoteQueryProxy>(this, "billId", Vote);
		this.$scope = new ForeignReference<District>(this, "scopeId", District);
	}
	
	private $scope: ForeignReference<District>;

	set scope(value: Partial<ForeignReference<District>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.scopeId = value.id as string;
		} else {
			this.scopeId = null;
		}
	}

	
}
			
export class BillHonestiumQueryProxy extends QueryProxy {
	get bill(): Partial<BillQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get answer(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get answered(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get billId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get pro(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get question(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class BillHonestium extends Entity<BillHonestiumQueryProxy> {
	get bill(): Partial<ForeignReference<Bill>> { return this.$bill; }
	answer: string;
	answered: Date;
	billId: string;
	declare id: string;
	pro: boolean;
	question: string;
	
	$$meta = {
		source: "bill_honestium",
		columns: {
			answer: { type: "text", name: "answer" },
			answered: { type: "timestamp", name: "answered" },
			billId: { type: "uuid", name: "bill_id" },
			id: { type: "uuid", name: "id" },
			pro: { type: "bool", name: "pro" },
			question: { type: "text", name: "question" }
		},
		get set(): DbSet<BillHonestium, BillHonestiumQueryProxy> { 
			return new DbSet<BillHonestium, BillHonestiumQueryProxy>(BillHonestium, null);
		}
	};
	
	constructor() {
		super();
		
		this.$bill = new ForeignReference<Bill>(this, "billId", Bill);
	}
	
	private $bill: ForeignReference<Bill>;

	set bill(value: Partial<ForeignReference<Bill>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.billId = value.id as string;
		} else {
			this.billId = null;
		}
	}

	
}
			
export class BoroughQueryProxy extends QueryProxy {
	get activeBoundary(): Partial<BoroughBoundaryQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get district(): Partial<DistrictQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activeBoundaryId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get aiDescription(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get aiSummary(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get assessed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get banner(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get color(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextReport(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextSummary(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextTagline(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get districtId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get incorporation(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get propertyPrefix(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get shortName(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get survey(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get ttsDescription(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Borough extends Entity<BoroughQueryProxy> {
	get activeBoundary(): Partial<ForeignReference<BoroughBoundary>> { return this.$activeBoundary; }
	assessments: PrimaryReference<BoroughAssessment, BoroughAssessmentQueryProxy>;
		boundaries: PrimaryReference<BoroughBoundary, BoroughBoundaryQueryProxy>;
		properties: PrimaryReference<Property, PropertyQueryProxy>;
		get district(): Partial<ForeignReference<District>> { return this.$district; }
	activeBoundaryId: string;
	aiDescription: string;
	aiSummary: string;
	assessed: Date;
	banner: string;
	color: string;
	contextReport: string;
	contextSummary: string;
	contextTagline: string;
	description: string;
	districtId: string;
	declare id: string;
	incorporation: Date;
	name: string;
	propertyPrefix: string;
	shortName: string;
	survey: boolean;
	tag: string;
	ttsDescription: string;
	
	$$meta = {
		source: "borough",
		columns: {
			activeBoundaryId: { type: "uuid", name: "active_boundary_id" },
			aiDescription: { type: "text", name: "ai_description" },
			aiSummary: { type: "text", name: "ai_summary" },
			assessed: { type: "timestamp", name: "assessed" },
			banner: { type: "text", name: "banner" },
			color: { type: "text", name: "color" },
			contextReport: { type: "text", name: "context_report" },
			contextSummary: { type: "text", name: "context_summary" },
			contextTagline: { type: "text", name: "context_tagline" },
			description: { type: "text", name: "description" },
			districtId: { type: "uuid", name: "district_id" },
			id: { type: "uuid", name: "id" },
			incorporation: { type: "timestamp", name: "incorporation" },
			name: { type: "text", name: "name" },
			propertyPrefix: { type: "text", name: "property_prefix" },
			shortName: { type: "text", name: "short_name" },
			survey: { type: "bool", name: "survey" },
			tag: { type: "text", name: "tag" },
			ttsDescription: { type: "text", name: "tts_description" }
		},
		get set(): DbSet<Borough, BoroughQueryProxy> { 
			return new DbSet<Borough, BoroughQueryProxy>(Borough, null);
		}
	};
	
	constructor() {
		super();
		
		this.$activeBoundary = new ForeignReference<BoroughBoundary>(this, "activeBoundaryId", BoroughBoundary);
	this.assessments = new PrimaryReference<BoroughAssessment, BoroughAssessmentQueryProxy>(this, "boroughId", BoroughAssessment);
		this.boundaries = new PrimaryReference<BoroughBoundary, BoroughBoundaryQueryProxy>(this, "boroughId", BoroughBoundary);
		this.properties = new PrimaryReference<Property, PropertyQueryProxy>(this, "boroughId", Property);
		this.$district = new ForeignReference<District>(this, "districtId", District);
	}
	
	private $activeBoundary: ForeignReference<BoroughBoundary>;

	set activeBoundary(value: Partial<ForeignReference<BoroughBoundary>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.activeBoundaryId = value.id as string;
		} else {
			this.activeBoundaryId = null;
		}
	}

	private $district: ForeignReference<District>;

	set district(value: Partial<ForeignReference<District>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.districtId = value.id as string;
		} else {
			this.districtId = null;
		}
	}

	
}
			
export class BoroughAssessmentQueryProxy extends QueryProxy {
	get borough(): Partial<BoroughQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameter(): Partial<BoroughAssessmentParameterQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get assessed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get boroughId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get confidence(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get value(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class BoroughAssessment extends Entity<BoroughAssessmentQueryProxy> {
	get borough(): Partial<ForeignReference<Borough>> { return this.$borough; }
	get parameter(): Partial<ForeignReference<BoroughAssessmentParameter>> { return this.$parameter; }
	assessed: Date;
	boroughId: string;
	confidence: number;
	declare id: string;
	parameterId: string;
	value: number;
	
	$$meta = {
		source: "borough_assessment",
		columns: {
			assessed: { type: "timestamp", name: "assessed" },
			boroughId: { type: "uuid", name: "borough_id" },
			confidence: { type: "float4", name: "confidence" },
			id: { type: "uuid", name: "id" },
			parameterId: { type: "uuid", name: "parameter_id" },
			value: { type: "float4", name: "value" }
		},
		get set(): DbSet<BoroughAssessment, BoroughAssessmentQueryProxy> { 
			return new DbSet<BoroughAssessment, BoroughAssessmentQueryProxy>(BoroughAssessment, null);
		}
	};
	
	constructor() {
		super();
		
		this.$borough = new ForeignReference<Borough>(this, "boroughId", Borough);
	this.$parameter = new ForeignReference<BoroughAssessmentParameter>(this, "parameterId", BoroughAssessmentParameter);
	}
	
	private $borough: ForeignReference<Borough>;

	set borough(value: Partial<ForeignReference<Borough>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.boroughId = value.id as string;
		} else {
			this.boroughId = null;
		}
	}

	private $parameter: ForeignReference<BoroughAssessmentParameter>;

	set parameter(value: Partial<ForeignReference<BoroughAssessmentParameter>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.parameterId = value.id as string;
		} else {
			this.parameterId = null;
		}
	}

	
}
			
export class BoroughAssessmentParameterQueryProxy extends QueryProxy {
	get high(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get low(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get prompt(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class BoroughAssessmentParameter extends Entity<BoroughAssessmentParameterQueryProxy> {
	assessments: PrimaryReference<BoroughAssessment, BoroughAssessmentQueryProxy>;
		high: string;
	declare id: string;
	low: string;
	name: string;
	prompt: string;
	
	$$meta = {
		source: "borough_assessment_parameter",
		columns: {
			high: { type: "text", name: "high" },
			id: { type: "uuid", name: "id" },
			low: { type: "text", name: "low" },
			name: { type: "text", name: "name" },
			prompt: { type: "text", name: "prompt" }
		},
		get set(): DbSet<BoroughAssessmentParameter, BoroughAssessmentParameterQueryProxy> { 
			return new DbSet<BoroughAssessmentParameter, BoroughAssessmentParameterQueryProxy>(BoroughAssessmentParameter, null);
		}
	};
	
	constructor() {
		super();
		
		this.assessments = new PrimaryReference<BoroughAssessment, BoroughAssessmentQueryProxy>(this, "parameterId", BoroughAssessment);
	}
}
			
export class BoroughBoundaryQueryProxy extends QueryProxy {
	get borough(): Partial<BoroughQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get boroughId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get changeComment(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get shape(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class BoroughBoundary extends Entity<BoroughBoundaryQueryProxy> {
	get borough(): Partial<ForeignReference<Borough>> { return this.$borough; }
	boroughId: string;
	changeComment: string;
	created: Date;
	declare id: string;
	shape: string;
	
	$$meta = {
		source: "borough_boundary",
		columns: {
			boroughId: { type: "uuid", name: "borough_id" },
			changeComment: { type: "text", name: "change_comment" },
			created: { type: "timestamp", name: "created" },
			id: { type: "uuid", name: "id" },
			shape: { type: "text", name: "shape" }
		},
		get set(): DbSet<BoroughBoundary, BoroughBoundaryQueryProxy> { 
			return new DbSet<BoroughBoundary, BoroughBoundaryQueryProxy>(BoroughBoundary, null);
		}
	};
	
	constructor() {
		super();
		
		this.$borough = new ForeignReference<Borough>(this, "boroughId", Borough);
	}
	
	private $borough: ForeignReference<Borough>;

	set borough(value: Partial<ForeignReference<Borough>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.boroughId = value.id as string;
		} else {
			this.boroughId = null;
		}
	}

	
}
			
export class BoroughDemandQueryProxy extends QueryProxy {
	get commodity(): Partial<CommodityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activates(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commodityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get likeliness(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class BoroughDemand extends Entity<BoroughDemandQueryProxy> {
	get commodity(): Partial<ForeignReference<Commodity>> { return this.$commodity; }
	rules: PrimaryReference<BoroughDemandRule, BoroughDemandRuleQueryProxy>;
		activates: Date;
	commodityId: string;
	declare id: string;
	likeliness: number;
	
	$$meta = {
		source: "borough_demand",
		columns: {
			activates: { type: "timestamp", name: "activates" },
			commodityId: { type: "uuid", name: "commodity_id" },
			id: { type: "uuid", name: "id" },
			likeliness: { type: "float4", name: "likeliness" }
		},
		get set(): DbSet<BoroughDemand, BoroughDemandQueryProxy> { 
			return new DbSet<BoroughDemand, BoroughDemandQueryProxy>(BoroughDemand, null);
		}
	};
	
	constructor() {
		super();
		
		this.$commodity = new ForeignReference<Commodity>(this, "commodityId", Commodity);
	this.rules = new PrimaryReference<BoroughDemandRule, BoroughDemandRuleQueryProxy>(this, "demandId", BoroughDemandRule);
	}
	
	private $commodity: ForeignReference<Commodity>;

	set commodity(value: Partial<ForeignReference<Commodity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.commodityId = value.id as string;
		} else {
			this.commodityId = null;
		}
	}

	
}
			
export class BoroughDemandRuleQueryProxy extends QueryProxy {
	get demand(): Partial<BoroughDemandQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameter(): Partial<BoroughAssessmentParameterQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get demandId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get operation(): "add" | "apply" | "subtract" { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterMaximum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterMinimum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get property(): "quality" | "quantity" { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get valueMaximum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get valueMinimum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class BoroughDemandRule extends Entity<BoroughDemandRuleQueryProxy> {
	get demand(): Partial<ForeignReference<BoroughDemand>> { return this.$demand; }
	get parameter(): Partial<ForeignReference<BoroughAssessmentParameter>> { return this.$parameter; }
	demandId: string;
	declare id: string;
	operation: ResidentialDemandRuleOperation;
	parameterId: string;
	parameterMaximum: number;
	parameterMinimum: number;
	property: ResidentialDemandRuleProperty;
	valueMaximum: number;
	valueMinimum: number;
	
	$$meta = {
		source: "borough_demand_rule",
		columns: {
			demandId: { type: "uuid", name: "demand_id" },
			id: { type: "uuid", name: "id" },
			operation: { type: "residential_demand_rule_operation", name: "operation" },
			parameterId: { type: "uuid", name: "parameter_id" },
			parameterMaximum: { type: "float4", name: "parameter_maximum" },
			parameterMinimum: { type: "float4", name: "parameter_minimum" },
			property: { type: "residential_demand_rule_property", name: "property" },
			valueMaximum: { type: "float4", name: "value_maximum" },
			valueMinimum: { type: "float4", name: "value_minimum" }
		},
		get set(): DbSet<BoroughDemandRule, BoroughDemandRuleQueryProxy> { 
			return new DbSet<BoroughDemandRule, BoroughDemandRuleQueryProxy>(BoroughDemandRule, null);
		}
	};
	
	constructor() {
		super();
		
		this.$demand = new ForeignReference<BoroughDemand>(this, "demandId", BoroughDemand);
	this.$parameter = new ForeignReference<BoroughAssessmentParameter>(this, "parameterId", BoroughAssessmentParameter);
	}
	
	private $demand: ForeignReference<BoroughDemand>;

	set demand(value: Partial<ForeignReference<BoroughDemand>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.demandId = value.id as string;
		} else {
			this.demandId = null;
		}
	}

	private $parameter: ForeignReference<BoroughAssessmentParameter>;

	set parameter(value: Partial<ForeignReference<BoroughAssessmentParameter>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.parameterId = value.id as string;
		} else {
			this.parameterId = null;
		}
	}

	
}
			
export class BridgeQueryProxy extends QueryProxy {
	get street(): Partial<StreetQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get path(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get streetId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Bridge extends Entity<BridgeQueryProxy> {
	get street(): Partial<ForeignReference<Street>> { return this.$street; }
	declare id: string;
	name: string;
	path: string;
	streetId: string;
	
	$$meta = {
		source: "bridge",
		columns: {
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			path: { type: "text", name: "path" },
			streetId: { type: "uuid", name: "street_id" }
		},
		get set(): DbSet<Bridge, BridgeQueryProxy> { 
			return new DbSet<Bridge, BridgeQueryProxy>(Bridge, null);
		}
	};
	
	constructor() {
		super();
		
		this.$street = new ForeignReference<Street>(this, "streetId", Street);
	}
	
	private $street: ForeignReference<Street>;

	set street(value: Partial<ForeignReference<Street>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.streetId = value.id as string;
		} else {
			this.streetId = null;
		}
	}

	
}
			
export class BuildingQueryProxy extends QueryProxy {
	get property(): Partial<PropertyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get archived(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get boundary(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get propertyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Building extends Entity<BuildingQueryProxy> {
	get property(): Partial<ForeignReference<Property>> { return this.$property; }
	archived: Date;
	boundary: string;
	created: Date;
	declare id: string;
	name: string;
	propertyId: string;
	
	$$meta = {
		source: "building",
		columns: {
			archived: { type: "timestamp", name: "archived" },
			boundary: { type: "text", name: "boundary" },
			created: { type: "timestamp", name: "created" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			propertyId: { type: "uuid", name: "property_id" }
		},
		get set(): DbSet<Building, BuildingQueryProxy> { 
			return new DbSet<Building, BuildingQueryProxy>(Building, null);
		}
	};
	
	constructor() {
		super();
		
		this.$property = new ForeignReference<Property>(this, "propertyId", Property);
	}
	
	private $property: ForeignReference<Property>;

	set property(value: Partial<ForeignReference<Property>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.propertyId = value.id as string;
		} else {
			this.propertyId = null;
		}
	}

	
}
			
export class CargoRouteQueryProxy extends QueryProxy {
	get operator(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get basePrice(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get bidirectional(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get duration(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get endX(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get endY(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get operatorId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get startX(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get startY(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CargoRoute extends Entity<CargoRouteQueryProxy> {
	get operator(): Partial<ForeignReference<LegalEntity>> { return this.$operator; }
	capacity: PrimaryReference<CargoRouteCapacity, CargoRouteCapacityQueryProxy>;
		transports: PrimaryReference<CommodityTransport, CommodityTransportQueryProxy>;
		basePrice: number;
	bidirectional: boolean;
	duration: number;
	endX: number;
	endY: number;
	declare id: string;
	name: string;
	operatorId: string;
	startX: number;
	startY: number;
	
	$$meta = {
		source: "cargo_route",
		columns: {
			basePrice: { type: "float4", name: "base_price" },
			bidirectional: { type: "bool", name: "bidirectional" },
			duration: { type: "int4", name: "duration" },
			endX: { type: "int4", name: "end_x" },
			endY: { type: "int4", name: "end_y" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			operatorId: { type: "uuid", name: "operator_id" },
			startX: { type: "int4", name: "start_x" },
			startY: { type: "int4", name: "start_y" }
		},
		get set(): DbSet<CargoRoute, CargoRouteQueryProxy> { 
			return new DbSet<CargoRoute, CargoRouteQueryProxy>(CargoRoute, null);
		}
	};
	
	constructor() {
		super();
		
		this.$operator = new ForeignReference<LegalEntity>(this, "operatorId", LegalEntity);
	this.capacity = new PrimaryReference<CargoRouteCapacity, CargoRouteCapacityQueryProxy>(this, "routeId", CargoRouteCapacity);
		this.transports = new PrimaryReference<CommodityTransport, CommodityTransportQueryProxy>(this, "routeId", CommodityTransport);
	}
	
	private $operator: ForeignReference<LegalEntity>;

	set operator(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.operatorId = value.id as string;
		} else {
			this.operatorId = null;
		}
	}

	
}
			
export class CargoRouteCapacityQueryProxy extends QueryProxy {
	get category(): Partial<CommodityCategoryQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get route(): Partial<CargoRouteQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get categoryId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get priceMultiplier(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get routeId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CargoRouteCapacity extends Entity<CargoRouteCapacityQueryProxy> {
	get category(): Partial<ForeignReference<CommodityCategory>> { return this.$category; }
	get route(): Partial<ForeignReference<CargoRoute>> { return this.$route; }
	categoryId: string;
	declare id: string;
	priceMultiplier: number;
	routeId: string;
	
	$$meta = {
		source: "cargo_route_capacity",
		columns: {
			categoryId: { type: "uuid", name: "category_id" },
			id: { type: "uuid", name: "id" },
			priceMultiplier: { type: "float4", name: "price_multiplier" },
			routeId: { type: "uuid", name: "route_id" }
		},
		get set(): DbSet<CargoRouteCapacity, CargoRouteCapacityQueryProxy> { 
			return new DbSet<CargoRouteCapacity, CargoRouteCapacityQueryProxy>(CargoRouteCapacity, null);
		}
	};
	
	constructor() {
		super();
		
		this.$category = new ForeignReference<CommodityCategory>(this, "categoryId", CommodityCategory);
	this.$route = new ForeignReference<CargoRoute>(this, "routeId", CargoRoute);
	}
	
	private $category: ForeignReference<CommodityCategory>;

	set category(value: Partial<ForeignReference<CommodityCategory>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.categoryId = value.id as string;
		} else {
			this.categoryId = null;
		}
	}

	private $route: ForeignReference<CargoRoute>;

	set route(value: Partial<ForeignReference<CargoRoute>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.routeId = value.id as string;
		} else {
			this.routeId = null;
		}
	}

	
}
			
export class ChatQueryProxy extends QueryProxy {
	get resident(): Partial<ResidentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get residentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get started(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Chat extends Entity<ChatQueryProxy> {
	interactions: PrimaryReference<ChatInteraction, ChatInteractionQueryProxy>;
		get resident(): Partial<ForeignReference<Resident>> { return this.$resident; }
	declare id: string;
	residentId: string;
	started: Date;
	tag: string;
	
	$$meta = {
		source: "chat",
		columns: {
			id: { type: "uuid", name: "id" },
			residentId: { type: "uuid", name: "resident_id" },
			started: { type: "timestamp", name: "started" },
			tag: { type: "text", name: "tag" }
		},
		get set(): DbSet<Chat, ChatQueryProxy> { 
			return new DbSet<Chat, ChatQueryProxy>(Chat, null);
		}
	};
	
	constructor() {
		super();
		
		this.interactions = new PrimaryReference<ChatInteraction, ChatInteractionQueryProxy>(this, "chatId", ChatInteraction);
		this.$resident = new ForeignReference<Resident>(this, "residentId", Resident);
	}
	
	private $resident: ForeignReference<Resident>;

	set resident(value: Partial<ForeignReference<Resident>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.residentId = value.id as string;
		} else {
			this.residentId = null;
		}
	}

	
}
			
export class ChatInteractionQueryProxy extends QueryProxy {
	get chat(): Partial<ChatQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get chatId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get containsInformationRequest(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get question(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get responded(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get response(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sent(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ChatInteraction extends Entity<ChatInteractionQueryProxy> {
	get chat(): Partial<ForeignReference<Chat>> { return this.$chat; }
	chatId: string;
	containsInformationRequest: boolean;
	declare id: string;
	question: string;
	responded: Date;
	response: string;
	sent: Date;
	
	$$meta = {
		source: "chat_interaction",
		columns: {
			chatId: { type: "uuid", name: "chat_id" },
			containsInformationRequest: { type: "bool", name: "contains_information_request" },
			id: { type: "uuid", name: "id" },
			question: { type: "text", name: "question" },
			responded: { type: "timestamp", name: "responded" },
			response: { type: "text", name: "response" },
			sent: { type: "timestamp", name: "sent" }
		},
		get set(): DbSet<ChatInteraction, ChatInteractionQueryProxy> { 
			return new DbSet<ChatInteraction, ChatInteractionQueryProxy>(ChatInteraction, null);
		}
	};
	
	constructor() {
		super();
		
		this.$chat = new ForeignReference<Chat>(this, "chatId", Chat);
	}
	
	private $chat: ForeignReference<Chat>;

	set chat(value: Partial<ForeignReference<Chat>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.chatId = value.id as string;
		} else {
			this.chatId = null;
		}
	}

	
}
			
export class CityQueryProxy extends QueryProxy {
	get mainImpression(): Partial<ImpressionQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get centerX(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get centerY(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get incorporated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get mainImpressionId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get orderIndex(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class City extends Entity<CityQueryProxy> {
	get mainImpression(): Partial<ForeignReference<Impression>> { return this.$mainImpression; }
	centerX: number;
	centerY: number;
	description: string;
	declare id: string;
	incorporated: Date;
	mainImpressionId: string;
	name: string;
	orderIndex: number;
	tag: string;
	
	$$meta = {
		source: "city",
		columns: {
			centerX: { type: "float4", name: "center_x" },
			centerY: { type: "float4", name: "center_y" },
			description: { type: "text", name: "description" },
			id: { type: "uuid", name: "id" },
			incorporated: { type: "timestamp", name: "incorporated" },
			mainImpressionId: { type: "uuid", name: "main_impression_id" },
			name: { type: "text", name: "name" },
			orderIndex: { type: "int4", name: "order_index" },
			tag: { type: "text", name: "tag" }
		},
		get set(): DbSet<City, CityQueryProxy> { 
			return new DbSet<City, CityQueryProxy>(City, null);
		}
	};
	
	constructor() {
		super();
		
		this.$mainImpression = new ForeignReference<Impression>(this, "mainImpressionId", Impression);
	}
	
	private $mainImpression: ForeignReference<Impression>;

	set mainImpression(value: Partial<ForeignReference<Impression>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.mainImpressionId = value.id as string;
		} else {
			this.mainImpressionId = null;
		}
	}

	
}
			
export class CommercialDemandQueryProxy extends QueryProxy {
	get commodity(): Partial<CommodityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activates(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commodityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get likeliness(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CommercialDemand extends Entity<CommercialDemandQueryProxy> {
	get commodity(): Partial<ForeignReference<Commodity>> { return this.$commodity; }
	rules: PrimaryReference<CommercialDemandRule, CommercialDemandRuleQueryProxy>;
		activates: Date;
	commodityId: string;
	declare id: string;
	likeliness: number;
	
	$$meta = {
		source: "commercial_demand",
		columns: {
			activates: { type: "timestamp", name: "activates" },
			commodityId: { type: "uuid", name: "commodity_id" },
			id: { type: "uuid", name: "id" },
			likeliness: { type: "float4", name: "likeliness" }
		},
		get set(): DbSet<CommercialDemand, CommercialDemandQueryProxy> { 
			return new DbSet<CommercialDemand, CommercialDemandQueryProxy>(CommercialDemand, null);
		}
	};
	
	constructor() {
		super();
		
		this.$commodity = new ForeignReference<Commodity>(this, "commodityId", Commodity);
	this.rules = new PrimaryReference<CommercialDemandRule, CommercialDemandRuleQueryProxy>(this, "demandId", CommercialDemandRule);
	}
	
	private $commodity: ForeignReference<Commodity>;

	set commodity(value: Partial<ForeignReference<Commodity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.commodityId = value.id as string;
		} else {
			this.commodityId = null;
		}
	}

	
}
			
export class CommercialDemandRuleQueryProxy extends QueryProxy {
	get demand(): Partial<CommercialDemandQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameter(): Partial<CompanyAssessmentParameterQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get demandId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get operation(): "add" | "apply" | "subtract" { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterMaximum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterMinimum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get property(): "quality" | "quantity" { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get valueMaximum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get valueMinimum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CommercialDemandRule extends Entity<CommercialDemandRuleQueryProxy> {
	get demand(): Partial<ForeignReference<CommercialDemand>> { return this.$demand; }
	get parameter(): Partial<ForeignReference<CompanyAssessmentParameter>> { return this.$parameter; }
	demandId: string;
	declare id: string;
	operation: ResidentialDemandRuleOperation;
	parameterId: string;
	parameterMaximum: number;
	parameterMinimum: number;
	property: ResidentialDemandRuleProperty;
	valueMaximum: number;
	valueMinimum: number;
	
	$$meta = {
		source: "commercial_demand_rule",
		columns: {
			demandId: { type: "uuid", name: "demand_id" },
			id: { type: "uuid", name: "id" },
			operation: { type: "residential_demand_rule_operation", name: "operation" },
			parameterId: { type: "uuid", name: "parameter_id" },
			parameterMaximum: { type: "float4", name: "parameter_maximum" },
			parameterMinimum: { type: "float4", name: "parameter_minimum" },
			property: { type: "residential_demand_rule_property", name: "property" },
			valueMaximum: { type: "float4", name: "value_maximum" },
			valueMinimum: { type: "float4", name: "value_minimum" }
		},
		get set(): DbSet<CommercialDemandRule, CommercialDemandRuleQueryProxy> { 
			return new DbSet<CommercialDemandRule, CommercialDemandRuleQueryProxy>(CommercialDemandRule, null);
		}
	};
	
	constructor() {
		super();
		
		this.$demand = new ForeignReference<CommercialDemand>(this, "demandId", CommercialDemand);
	this.$parameter = new ForeignReference<CompanyAssessmentParameter>(this, "parameterId", CompanyAssessmentParameter);
	}
	
	private $demand: ForeignReference<CommercialDemand>;

	set demand(value: Partial<ForeignReference<CommercialDemand>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.demandId = value.id as string;
		} else {
			this.demandId = null;
		}
	}

	private $parameter: ForeignReference<CompanyAssessmentParameter>;

	set parameter(value: Partial<ForeignReference<CompanyAssessmentParameter>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.parameterId = value.id as string;
		} else {
			this.parameterId = null;
		}
	}

	
}
			
export class CommodityQueryProxy extends QueryProxy {
	get activeBoroughDemand(): Partial<BoroughDemandQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activeCommercialDemand(): Partial<CommercialDemandQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activeResidentialDemand(): Partial<ResidentialDemandQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get category(): Partial<CommodityCategoryQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get icon(): Partial<CommodityIconQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get innovationCycle(): Partial<MarketCycleQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tradingUnit(): Partial<CommodityTradingUnitQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activeBoroughDemandId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activeCommercialDemandId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activeResidentialDemandId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get categoryId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get depreciation(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get heft(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get iconId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get innovated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get innovationCycleId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get residentialOwnershipLikeliness(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get seedRulesCreated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get symbol(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tradingUnitCommercialBaseline(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tradingUnitId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tradingUnitRetailBaseline(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Commodity extends Entity<CommodityQueryProxy> {
	get activeBoroughDemand(): Partial<ForeignReference<BoroughDemand>> { return this.$activeBoroughDemand; }
	get activeCommercialDemand(): Partial<ForeignReference<CommercialDemand>> { return this.$activeCommercialDemand; }
	get activeResidentialDemand(): Partial<ForeignReference<ResidentialDemand>> { return this.$activeResidentialDemand; }
	get category(): Partial<ForeignReference<CommodityCategory>> { return this.$category; }
	asks: PrimaryReference<TradeAsk, TradeAskQueryProxy>;
		bids: PrimaryReference<TradeBid, TradeBidQueryProxy>;
		boroughDemand: PrimaryReference<BoroughDemand, BoroughDemandQueryProxy>;
		commercialDemand: PrimaryReference<CommercialDemand, CommercialDemandQueryProxy>;
		productionInputs: PrimaryReference<ProductionInput, ProductionInputQueryProxy>;
		productionOutputs: PrimaryReference<ProductionOutput, ProductionOutputQueryProxy>;
		ratings: PrimaryReference<CommodityRating, CommodityRatingQueryProxy>;
		residentialDemand: PrimaryReference<ResidentialDemand, ResidentialDemandQueryProxy>;
		stockSeedRules: PrimaryReference<StockSeedRule, StockSeedRuleQueryProxy>;
		stockSeeds: PrimaryReference<StockSeed, StockSeedQueryProxy>;
		transports: PrimaryReference<CommodityTransport, CommodityTransportQueryProxy>;
		get icon(): Partial<ForeignReference<CommodityIcon>> { return this.$icon; }
	get innovationCycle(): Partial<ForeignReference<MarketCycle>> { return this.$innovationCycle; }
	get tradingUnit(): Partial<ForeignReference<CommodityTradingUnit>> { return this.$tradingUnit; }
	activeBoroughDemandId: string;
	activeCommercialDemandId: string;
	activeResidentialDemandId: string;
	categoryId: string;
	depreciation: number;
	description: string;
	heft: number;
	iconId: string;
	declare id: string;
	innovated: Date;
	innovationCycleId: string;
	name: string;
	residentialOwnershipLikeliness: number;
	seedRulesCreated: Date;
	symbol: string;
	tag: string;
	tradingUnitCommercialBaseline: number;
	tradingUnitId: string;
	tradingUnitRetailBaseline: number;
	
	$$meta = {
		source: "commodity",
		columns: {
			activeBoroughDemandId: { type: "uuid", name: "active_borough_demand_id" },
			activeCommercialDemandId: { type: "uuid", name: "active_commercial_demand_id" },
			activeResidentialDemandId: { type: "uuid", name: "active_residential_demand_id" },
			categoryId: { type: "uuid", name: "category_id" },
			depreciation: { type: "float4", name: "depreciation" },
			description: { type: "text", name: "description" },
			heft: { type: "float4", name: "heft" },
			iconId: { type: "uuid", name: "icon_id" },
			id: { type: "uuid", name: "id" },
			innovated: { type: "timestamp", name: "innovated" },
			innovationCycleId: { type: "uuid", name: "innovation_cycle_id" },
			name: { type: "text", name: "name" },
			residentialOwnershipLikeliness: { type: "float4", name: "residential_ownership_likeliness" },
			seedRulesCreated: { type: "timestamp", name: "seed_rules_created" },
			symbol: { type: "text", name: "symbol" },
			tag: { type: "text", name: "tag" },
			tradingUnitCommercialBaseline: { type: "int4", name: "trading_unit_commercial_baseline" },
			tradingUnitId: { type: "uuid", name: "trading_unit_id" },
			tradingUnitRetailBaseline: { type: "int4", name: "trading_unit_retail_baseline" }
		},
		get set(): DbSet<Commodity, CommodityQueryProxy> { 
			return new DbSet<Commodity, CommodityQueryProxy>(Commodity, null);
		}
	};
	
	constructor() {
		super();
		
		this.$activeBoroughDemand = new ForeignReference<BoroughDemand>(this, "activeBoroughDemandId", BoroughDemand);
	this.$activeCommercialDemand = new ForeignReference<CommercialDemand>(this, "activeCommercialDemandId", CommercialDemand);
	this.$activeResidentialDemand = new ForeignReference<ResidentialDemand>(this, "activeResidentialDemandId", ResidentialDemand);
	this.$category = new ForeignReference<CommodityCategory>(this, "categoryId", CommodityCategory);
	this.asks = new PrimaryReference<TradeAsk, TradeAskQueryProxy>(this, "commodityId", TradeAsk);
		this.bids = new PrimaryReference<TradeBid, TradeBidQueryProxy>(this, "commodityId", TradeBid);
		this.boroughDemand = new PrimaryReference<BoroughDemand, BoroughDemandQueryProxy>(this, "commodityId", BoroughDemand);
		this.commercialDemand = new PrimaryReference<CommercialDemand, CommercialDemandQueryProxy>(this, "commodityId", CommercialDemand);
		this.productionInputs = new PrimaryReference<ProductionInput, ProductionInputQueryProxy>(this, "commodityId", ProductionInput);
		this.productionOutputs = new PrimaryReference<ProductionOutput, ProductionOutputQueryProxy>(this, "commodityId", ProductionOutput);
		this.ratings = new PrimaryReference<CommodityRating, CommodityRatingQueryProxy>(this, "commodityId", CommodityRating);
		this.residentialDemand = new PrimaryReference<ResidentialDemand, ResidentialDemandQueryProxy>(this, "commodityId", ResidentialDemand);
		this.stockSeedRules = new PrimaryReference<StockSeedRule, StockSeedRuleQueryProxy>(this, "commodityId", StockSeedRule);
		this.stockSeeds = new PrimaryReference<StockSeed, StockSeedQueryProxy>(this, "commodityId", StockSeed);
		this.transports = new PrimaryReference<CommodityTransport, CommodityTransportQueryProxy>(this, "commodityId", CommodityTransport);
		this.$icon = new ForeignReference<CommodityIcon>(this, "iconId", CommodityIcon);
	this.$innovationCycle = new ForeignReference<MarketCycle>(this, "innovationCycleId", MarketCycle);
	this.$tradingUnit = new ForeignReference<CommodityTradingUnit>(this, "tradingUnitId", CommodityTradingUnit);
	}
	
	private $activeBoroughDemand: ForeignReference<BoroughDemand>;

	set activeBoroughDemand(value: Partial<ForeignReference<BoroughDemand>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.activeBoroughDemandId = value.id as string;
		} else {
			this.activeBoroughDemandId = null;
		}
	}

	private $activeCommercialDemand: ForeignReference<CommercialDemand>;

	set activeCommercialDemand(value: Partial<ForeignReference<CommercialDemand>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.activeCommercialDemandId = value.id as string;
		} else {
			this.activeCommercialDemandId = null;
		}
	}

	private $activeResidentialDemand: ForeignReference<ResidentialDemand>;

	set activeResidentialDemand(value: Partial<ForeignReference<ResidentialDemand>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.activeResidentialDemandId = value.id as string;
		} else {
			this.activeResidentialDemandId = null;
		}
	}

	private $category: ForeignReference<CommodityCategory>;

	set category(value: Partial<ForeignReference<CommodityCategory>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.categoryId = value.id as string;
		} else {
			this.categoryId = null;
		}
	}

	private $icon: ForeignReference<CommodityIcon>;

	set icon(value: Partial<ForeignReference<CommodityIcon>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.iconId = value.id as string;
		} else {
			this.iconId = null;
		}
	}

	private $innovationCycle: ForeignReference<MarketCycle>;

	set innovationCycle(value: Partial<ForeignReference<MarketCycle>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.innovationCycleId = value.id as string;
		} else {
			this.innovationCycleId = null;
		}
	}

	private $tradingUnit: ForeignReference<CommodityTradingUnit>;

	set tradingUnit(value: Partial<ForeignReference<CommodityTradingUnit>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.tradingUnitId = value.id as string;
		} else {
			this.tradingUnitId = null;
		}
	}

	
}
			
export class CommodityCategoryQueryProxy extends QueryProxy {
	get parent(): Partial<CommodityCategoryQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get segment(): Partial<MarketSegmentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get harmonizedSystemCode(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get segmentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CommodityCategory extends Entity<CommodityCategoryQueryProxy> {
	cargoCapacity: PrimaryReference<CargoRouteCapacity, CargoRouteCapacityQueryProxy>;
		commodities: PrimaryReference<Commodity, CommodityQueryProxy>;
		get parent(): Partial<ForeignReference<CommodityCategory>> { return this.$parent; }
	children: PrimaryReference<CommodityCategory, CommodityCategoryQueryProxy>;
		get segment(): Partial<ForeignReference<MarketSegment>> { return this.$segment; }
	description: string;
	harmonizedSystemCode: number;
	declare id: string;
	name: string;
	parentId: string;
	segmentId: string;
	
	$$meta = {
		source: "commodity_category",
		columns: {
			description: { type: "text", name: "description" },
			harmonizedSystemCode: { type: "int4", name: "harmonized_system_code" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			parentId: { type: "uuid", name: "parent_id" },
			segmentId: { type: "uuid", name: "segment_id" }
		},
		get set(): DbSet<CommodityCategory, CommodityCategoryQueryProxy> { 
			return new DbSet<CommodityCategory, CommodityCategoryQueryProxy>(CommodityCategory, null);
		}
	};
	
	constructor() {
		super();
		
		this.cargoCapacity = new PrimaryReference<CargoRouteCapacity, CargoRouteCapacityQueryProxy>(this, "categoryId", CargoRouteCapacity);
		this.commodities = new PrimaryReference<Commodity, CommodityQueryProxy>(this, "categoryId", Commodity);
		this.$parent = new ForeignReference<CommodityCategory>(this, "parentId", CommodityCategory);
	this.children = new PrimaryReference<CommodityCategory, CommodityCategoryQueryProxy>(this, "parentId", CommodityCategory);
		this.$segment = new ForeignReference<MarketSegment>(this, "segmentId", MarketSegment);
	}
	
	private $parent: ForeignReference<CommodityCategory>;

	set parent(value: Partial<ForeignReference<CommodityCategory>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.parentId = value.id as string;
		} else {
			this.parentId = null;
		}
	}

	private $segment: ForeignReference<MarketSegment>;

	set segment(value: Partial<ForeignReference<MarketSegment>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.segmentId = value.id as string;
		} else {
			this.segmentId = null;
		}
	}

	
}
			
export class CommodityIconQueryProxy extends QueryProxy {
	get icon(): Partial<QueryBuffer> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CommodityIcon extends Entity<CommodityIconQueryProxy> {
	icon: Buffer;
	declare id: string;
	tag: string;
	
	$$meta = {
		source: "commodity_icon",
		columns: {
			icon: { type: "bytea", name: "icon" },
			id: { type: "uuid", name: "id" },
			tag: { type: "text", name: "tag" }
		},
		get set(): DbSet<CommodityIcon, CommodityIconQueryProxy> { 
			return new DbSet<CommodityIcon, CommodityIconQueryProxy>(CommodityIcon, null);
		}
	};
}
			
export class CommodityRatingQueryProxy extends QueryProxy {
	get commodity(): Partial<CommodityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get cycle(): Partial<MarketCycleQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commercialDemand(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commercialStockSize(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commodityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get cycleId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get price(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get retailDemand(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get retailStockSize(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CommodityRating extends Entity<CommodityRatingQueryProxy> {
	get commodity(): Partial<ForeignReference<Commodity>> { return this.$commodity; }
	get cycle(): Partial<ForeignReference<MarketCycle>> { return this.$cycle; }
	commercialDemand: number;
	commercialStockSize: number;
	commodityId: string;
	cycleId: string;
	declare id: string;
	price: number;
	retailDemand: number;
	retailStockSize: number;
	
	$$meta = {
		source: "commodity_rating",
		columns: {
			commercialDemand: { type: "float4", name: "commercial_demand" },
			commercialStockSize: { type: "float4", name: "commercial_stock_size" },
			commodityId: { type: "uuid", name: "commodity_id" },
			cycleId: { type: "uuid", name: "cycle_id" },
			id: { type: "uuid", name: "id" },
			price: { type: "float4", name: "price" },
			retailDemand: { type: "float4", name: "retail_demand" },
			retailStockSize: { type: "float4", name: "retail_stock_size" }
		},
		get set(): DbSet<CommodityRating, CommodityRatingQueryProxy> { 
			return new DbSet<CommodityRating, CommodityRatingQueryProxy>(CommodityRating, null);
		}
	};
	
	constructor() {
		super();
		
		this.$commodity = new ForeignReference<Commodity>(this, "commodityId", Commodity);
	this.$cycle = new ForeignReference<MarketCycle>(this, "cycleId", MarketCycle);
	}
	
	private $commodity: ForeignReference<Commodity>;

	set commodity(value: Partial<ForeignReference<Commodity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.commodityId = value.id as string;
		} else {
			this.commodityId = null;
		}
	}

	private $cycle: ForeignReference<MarketCycle>;

	set cycle(value: Partial<ForeignReference<MarketCycle>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.cycleId = value.id as string;
		} else {
			this.cycleId = null;
		}
	}

	
}
			
export class CommodityTradingUnitQueryProxy extends QueryProxy {
	get baseUnit(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get format(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get shorthands(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get whole(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CommodityTradingUnit extends Entity<CommodityTradingUnitQueryProxy> {
	baseUnit: string;
	format: string;
	declare id: string;
	name: string;
	shorthands: string;
	whole: boolean;
	
	$$meta = {
		source: "commodity_trading_unit",
		columns: {
			baseUnit: { type: "text", name: "base_unit" },
			format: { type: "text", name: "format" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			shorthands: { type: "text", name: "shorthands" },
			whole: { type: "bool", name: "whole" }
		},
		get set(): DbSet<CommodityTradingUnit, CommodityTradingUnitQueryProxy> { 
			return new DbSet<CommodityTradingUnit, CommodityTradingUnitQueryProxy>(CommodityTradingUnit, null);
		}
	};
}
			
export class CommodityTransportQueryProxy extends QueryProxy {
	get commodity(): Partial<CommodityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get customer(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get route(): Partial<CargoRouteQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commodityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get customerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get duration(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get forward(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get price(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get quantity(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get routeId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get started(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CommodityTransport extends Entity<CommodityTransportQueryProxy> {
	get commodity(): Partial<ForeignReference<Commodity>> { return this.$commodity; }
	get customer(): Partial<ForeignReference<LegalEntity>> { return this.$customer; }
	get route(): Partial<ForeignReference<CargoRoute>> { return this.$route; }
	commodityId: string;
	customerId: string;
	duration: number;
	forward: boolean;
	declare id: string;
	price: number;
	quantity: number;
	routeId: string;
	started: Date;
	
	$$meta = {
		source: "commodity_transport",
		columns: {
			commodityId: { type: "uuid", name: "commodity_id" },
			customerId: { type: "uuid", name: "customer_id" },
			duration: { type: "int4", name: "duration" },
			forward: { type: "bool", name: "forward" },
			id: { type: "uuid", name: "id" },
			price: { type: "float4", name: "price" },
			quantity: { type: "float4", name: "quantity" },
			routeId: { type: "uuid", name: "route_id" },
			started: { type: "timestamp", name: "started" }
		},
		get set(): DbSet<CommodityTransport, CommodityTransportQueryProxy> { 
			return new DbSet<CommodityTransport, CommodityTransportQueryProxy>(CommodityTransport, null);
		}
	};
	
	constructor() {
		super();
		
		this.$commodity = new ForeignReference<Commodity>(this, "commodityId", Commodity);
	this.$customer = new ForeignReference<LegalEntity>(this, "customerId", LegalEntity);
	this.$route = new ForeignReference<CargoRoute>(this, "routeId", CargoRoute);
	}
	
	private $commodity: ForeignReference<Commodity>;

	set commodity(value: Partial<ForeignReference<Commodity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.commodityId = value.id as string;
		} else {
			this.commodityId = null;
		}
	}

	private $customer: ForeignReference<LegalEntity>;

	set customer(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.customerId = value.id as string;
		} else {
			this.customerId = null;
		}
	}

	private $route: ForeignReference<CargoRoute>;

	set route(value: Partial<ForeignReference<CargoRoute>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.routeId = value.id as string;
		} else {
			this.routeId = null;
		}
	}

	
}
			
export class CompanyQueryProxy extends QueryProxy {
	get assessed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get banner(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextReport(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextSummary(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextTagline(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get incorporated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get purpose(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get type(): "company" | "department" | "government_company" | "guild" | "non_profit" { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Company extends Entity<CompanyQueryProxy> {
	assessments: PrimaryReference<CompanyAssessment, CompanyAssessmentQueryProxy>;
		offices: PrimaryReference<Office, OfficeQueryProxy>;
		assessed: Date;
	banner: string;
	contextReport: string;
	contextSummary: string;
	contextTagline: string;
	created: Date;
	description: string;
	declare id: string;
	incorporated: Date;
	name: string;
	purpose: string;
	tag: string;
	type: CompanyType;
	
	$$meta = {
		source: "company",
		columns: {
			assessed: { type: "timestamp", name: "assessed" },
			banner: { type: "text", name: "banner" },
			contextReport: { type: "text", name: "context_report" },
			contextSummary: { type: "text", name: "context_summary" },
			contextTagline: { type: "text", name: "context_tagline" },
			created: { type: "timestamp", name: "created" },
			description: { type: "text", name: "description" },
			id: { type: "uuid", name: "id" },
			incorporated: { type: "timestamp", name: "incorporated" },
			name: { type: "text", name: "name" },
			purpose: { type: "text", name: "purpose" },
			tag: { type: "text", name: "tag" },
			type: { type: "company_type", name: "type" }
		},
		get set(): DbSet<Company, CompanyQueryProxy> { 
			return new DbSet<Company, CompanyQueryProxy>(Company, null);
		}
	};
	
	constructor() {
		super();
		
		this.assessments = new PrimaryReference<CompanyAssessment, CompanyAssessmentQueryProxy>(this, "companyId", CompanyAssessment);
		this.offices = new PrimaryReference<Office, OfficeQueryProxy>(this, "companyId", Office);
	}
}
			
export class CompanyAssessmentQueryProxy extends QueryProxy {
	get company(): Partial<CompanyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameter(): Partial<CompanyAssessmentParameterQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get assessed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get companyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get confidence(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get value(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CompanyAssessment extends Entity<CompanyAssessmentQueryProxy> {
	get company(): Partial<ForeignReference<Company>> { return this.$company; }
	get parameter(): Partial<ForeignReference<CompanyAssessmentParameter>> { return this.$parameter; }
	assessed: Date;
	companyId: string;
	confidence: number;
	declare id: string;
	parameterId: string;
	value: number;
	
	$$meta = {
		source: "company_assessment",
		columns: {
			assessed: { type: "timestamp", name: "assessed" },
			companyId: { type: "uuid", name: "company_id" },
			confidence: { type: "float4", name: "confidence" },
			id: { type: "uuid", name: "id" },
			parameterId: { type: "uuid", name: "parameter_id" },
			value: { type: "float4", name: "value" }
		},
		get set(): DbSet<CompanyAssessment, CompanyAssessmentQueryProxy> { 
			return new DbSet<CompanyAssessment, CompanyAssessmentQueryProxy>(CompanyAssessment, null);
		}
	};
	
	constructor() {
		super();
		
		this.$company = new ForeignReference<Company>(this, "companyId", Company);
	this.$parameter = new ForeignReference<CompanyAssessmentParameter>(this, "parameterId", CompanyAssessmentParameter);
	}
	
	private $company: ForeignReference<Company>;

	set company(value: Partial<ForeignReference<Company>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.companyId = value.id as string;
		} else {
			this.companyId = null;
		}
	}

	private $parameter: ForeignReference<CompanyAssessmentParameter>;

	set parameter(value: Partial<ForeignReference<CompanyAssessmentParameter>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.parameterId = value.id as string;
		} else {
			this.parameterId = null;
		}
	}

	
}
			
export class CompanyAssessmentParameterQueryProxy extends QueryProxy {
	get high(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get low(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get prompt(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CompanyAssessmentParameter extends Entity<CompanyAssessmentParameterQueryProxy> {
	assessments: PrimaryReference<CompanyAssessment, CompanyAssessmentQueryProxy>;
		high: string;
	declare id: string;
	low: string;
	name: string;
	prompt: string;
	
	$$meta = {
		source: "company_assessment_parameter",
		columns: {
			high: { type: "text", name: "high" },
			id: { type: "uuid", name: "id" },
			low: { type: "text", name: "low" },
			name: { type: "text", name: "name" },
			prompt: { type: "text", name: "prompt" }
		},
		get set(): DbSet<CompanyAssessmentParameter, CompanyAssessmentParameterQueryProxy> { 
			return new DbSet<CompanyAssessmentParameter, CompanyAssessmentParameterQueryProxy>(CompanyAssessmentParameter, null);
		}
	};
	
	constructor() {
		super();
		
		this.assessments = new PrimaryReference<CompanyAssessment, CompanyAssessmentQueryProxy>(this, "parameterId", CompanyAssessment);
	}
}
			
export class CourtCaseQueryProxy extends QueryProxy {
	get claimant(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get defendant(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get jurisdiction(): Partial<DistrictQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get verdict(): Partial<JuryVerdictQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get claimantId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get defendantId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get filed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get identifier(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get judged(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get jurisdictionId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get submittedClaim(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get submittedDefense(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get verdictId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CourtCase extends Entity<CourtCaseQueryProxy> {
	get claimant(): Partial<ForeignReference<LegalEntity>> { return this.$claimant; }
	claims: PrimaryReference<CourtCaseClaim, CourtCaseClaimQueryProxy>;
		defenses: PrimaryReference<CourtCaseDefense, CourtCaseDefenseQueryProxy>;
		jury: PrimaryReference<Juror, JurorQueryProxy>;
		referencedDefinitions: PrimaryReference<CourtCaseReferenceDefinition, CourtCaseReferenceDefinitionQueryProxy>;
		referencedLaws: PrimaryReference<CourtCaseReferenceLaw, CourtCaseReferenceLawQueryProxy>;
		get defendant(): Partial<ForeignReference<LegalEntity>> { return this.$defendant; }
	get jurisdiction(): Partial<ForeignReference<District>> { return this.$jurisdiction; }
	get verdict(): Partial<ForeignReference<JuryVerdict>> { return this.$verdict; }
	claimantId: string;
	defendantId: string;
	filed: Date;
	declare id: string;
	identifier: string;
	judged: Date;
	jurisdictionId: string;
	submittedClaim: string;
	submittedDefense: string;
	verdictId: string;
	
	$$meta = {
		source: "court_case",
		columns: {
			claimantId: { type: "uuid", name: "claimant_id" },
			defendantId: { type: "uuid", name: "defendant_id" },
			filed: { type: "timestamp", name: "filed" },
			id: { type: "uuid", name: "id" },
			identifier: { type: "text", name: "identifier" },
			judged: { type: "timestamp", name: "judged" },
			jurisdictionId: { type: "uuid", name: "jurisdiction_id" },
			submittedClaim: { type: "text", name: "submitted_claim" },
			submittedDefense: { type: "text", name: "submitted_defense" },
			verdictId: { type: "uuid", name: "verdict_id" }
		},
		get set(): DbSet<CourtCase, CourtCaseQueryProxy> { 
			return new DbSet<CourtCase, CourtCaseQueryProxy>(CourtCase, null);
		}
	};
	
	constructor() {
		super();
		
		this.$claimant = new ForeignReference<LegalEntity>(this, "claimantId", LegalEntity);
	this.claims = new PrimaryReference<CourtCaseClaim, CourtCaseClaimQueryProxy>(this, "courtCaseId", CourtCaseClaim);
		this.defenses = new PrimaryReference<CourtCaseDefense, CourtCaseDefenseQueryProxy>(this, "courtCaseId", CourtCaseDefense);
		this.jury = new PrimaryReference<Juror, JurorQueryProxy>(this, "courtCaseId", Juror);
		this.referencedDefinitions = new PrimaryReference<CourtCaseReferenceDefinition, CourtCaseReferenceDefinitionQueryProxy>(this, "courtCaseId", CourtCaseReferenceDefinition);
		this.referencedLaws = new PrimaryReference<CourtCaseReferenceLaw, CourtCaseReferenceLawQueryProxy>(this, "courtCaseId", CourtCaseReferenceLaw);
		this.$defendant = new ForeignReference<LegalEntity>(this, "defendantId", LegalEntity);
	this.$jurisdiction = new ForeignReference<District>(this, "jurisdictionId", District);
	this.$verdict = new ForeignReference<JuryVerdict>(this, "verdictId", JuryVerdict);
	}
	
	private $claimant: ForeignReference<LegalEntity>;

	set claimant(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.claimantId = value.id as string;
		} else {
			this.claimantId = null;
		}
	}

	private $defendant: ForeignReference<LegalEntity>;

	set defendant(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.defendantId = value.id as string;
		} else {
			this.defendantId = null;
		}
	}

	private $jurisdiction: ForeignReference<District>;

	set jurisdiction(value: Partial<ForeignReference<District>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.jurisdictionId = value.id as string;
		} else {
			this.jurisdictionId = null;
		}
	}

	private $verdict: ForeignReference<JuryVerdict>;

	set verdict(value: Partial<ForeignReference<JuryVerdict>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.verdictId = value.id as string;
		} else {
			this.verdictId = null;
		}
	}

	
}
			
export class CourtCaseClaimQueryProxy extends QueryProxy {
	get courtCase(): Partial<CourtCaseQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get content(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get courtCaseId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CourtCaseClaim extends Entity<CourtCaseClaimQueryProxy> {
	get courtCase(): Partial<ForeignReference<CourtCase>> { return this.$courtCase; }
	content: string;
	courtCaseId: string;
	declare id: string;
	
	$$meta = {
		source: "court_case_claim",
		columns: {
			content: { type: "text", name: "content" },
			courtCaseId: { type: "uuid", name: "court_case_id" },
			id: { type: "uuid", name: "id" }
		},
		get set(): DbSet<CourtCaseClaim, CourtCaseClaimQueryProxy> { 
			return new DbSet<CourtCaseClaim, CourtCaseClaimQueryProxy>(CourtCaseClaim, null);
		}
	};
	
	constructor() {
		super();
		
		this.$courtCase = new ForeignReference<CourtCase>(this, "courtCaseId", CourtCase);
	}
	
	private $courtCase: ForeignReference<CourtCase>;

	set courtCase(value: Partial<ForeignReference<CourtCase>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.courtCaseId = value.id as string;
		} else {
			this.courtCaseId = null;
		}
	}

	
}
			
export class CourtCaseDefenseQueryProxy extends QueryProxy {
	get courtCase(): Partial<CourtCaseQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get content(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get courtCaseId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CourtCaseDefense extends Entity<CourtCaseDefenseQueryProxy> {
	get courtCase(): Partial<ForeignReference<CourtCase>> { return this.$courtCase; }
	content: string;
	courtCaseId: string;
	declare id: string;
	
	$$meta = {
		source: "court_case_defense",
		columns: {
			content: { type: "text", name: "content" },
			courtCaseId: { type: "uuid", name: "court_case_id" },
			id: { type: "uuid", name: "id" }
		},
		get set(): DbSet<CourtCaseDefense, CourtCaseDefenseQueryProxy> { 
			return new DbSet<CourtCaseDefense, CourtCaseDefenseQueryProxy>(CourtCaseDefense, null);
		}
	};
	
	constructor() {
		super();
		
		this.$courtCase = new ForeignReference<CourtCase>(this, "courtCaseId", CourtCase);
	}
	
	private $courtCase: ForeignReference<CourtCase>;

	set courtCase(value: Partial<ForeignReference<CourtCase>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.courtCaseId = value.id as string;
		} else {
			this.courtCaseId = null;
		}
	}

	
}
			
export class CourtCaseReferenceDefinitionQueryProxy extends QueryProxy {
	get courtCase(): Partial<CourtCaseQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get definition(): Partial<LegalDefinitionQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get courtCaseId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get definitionId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CourtCaseReferenceDefinition extends Entity<CourtCaseReferenceDefinitionQueryProxy> {
	get courtCase(): Partial<ForeignReference<CourtCase>> { return this.$courtCase; }
	get definition(): Partial<ForeignReference<LegalDefinition>> { return this.$definition; }
	courtCaseId: string;
	definitionId: string;
	declare id: string;
	
	$$meta = {
		source: "court_case_reference_definition",
		columns: {
			courtCaseId: { type: "uuid", name: "court_case_id" },
			definitionId: { type: "uuid", name: "definition_id" },
			id: { type: "uuid", name: "id" }
		},
		get set(): DbSet<CourtCaseReferenceDefinition, CourtCaseReferenceDefinitionQueryProxy> { 
			return new DbSet<CourtCaseReferenceDefinition, CourtCaseReferenceDefinitionQueryProxy>(CourtCaseReferenceDefinition, null);
		}
	};
	
	constructor() {
		super();
		
		this.$courtCase = new ForeignReference<CourtCase>(this, "courtCaseId", CourtCase);
	this.$definition = new ForeignReference<LegalDefinition>(this, "definitionId", LegalDefinition);
	}
	
	private $courtCase: ForeignReference<CourtCase>;

	set courtCase(value: Partial<ForeignReference<CourtCase>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.courtCaseId = value.id as string;
		} else {
			this.courtCaseId = null;
		}
	}

	private $definition: ForeignReference<LegalDefinition>;

	set definition(value: Partial<ForeignReference<LegalDefinition>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.definitionId = value.id as string;
		} else {
			this.definitionId = null;
		}
	}

	
}
			
export class CourtCaseReferenceLawQueryProxy extends QueryProxy {
	get courtCase(): Partial<CourtCaseQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get law(): Partial<LawQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get courtCaseId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get lawId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CourtCaseReferenceLaw extends Entity<CourtCaseReferenceLawQueryProxy> {
	get courtCase(): Partial<ForeignReference<CourtCase>> { return this.$courtCase; }
	get law(): Partial<ForeignReference<Law>> { return this.$law; }
	courtCaseId: string;
	declare id: string;
	lawId: string;
	
	$$meta = {
		source: "court_case_reference_law",
		columns: {
			courtCaseId: { type: "uuid", name: "court_case_id" },
			id: { type: "uuid", name: "id" },
			lawId: { type: "uuid", name: "law_id" }
		},
		get set(): DbSet<CourtCaseReferenceLaw, CourtCaseReferenceLawQueryProxy> { 
			return new DbSet<CourtCaseReferenceLaw, CourtCaseReferenceLawQueryProxy>(CourtCaseReferenceLaw, null);
		}
	};
	
	constructor() {
		super();
		
		this.$courtCase = new ForeignReference<CourtCase>(this, "courtCaseId", CourtCase);
	this.$law = new ForeignReference<Law>(this, "lawId", Law);
	}
	
	private $courtCase: ForeignReference<CourtCase>;

	set courtCase(value: Partial<ForeignReference<CourtCase>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.courtCaseId = value.id as string;
		} else {
			this.courtCaseId = null;
		}
	}

	private $law: ForeignReference<Law>;

	set law(value: Partial<ForeignReference<Law>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.lawId = value.id as string;
		} else {
			this.lawId = null;
		}
	}

	
}
			
export class DistrictQueryProxy extends QueryProxy {
	get parent(): Partial<DistrictQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get billPrefix(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get courtCaseFormat(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get includeInMinimap(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get incorporation(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get jurySize(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get lawBookFormat(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get maximumJurorOpinionSubmissions(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class District extends Entity<DistrictQueryProxy> {
	boroughs: PrimaryReference<Borough, BoroughQueryProxy>;
		courtCases: PrimaryReference<CourtCase, CourtCaseQueryProxy>;
		rootLawBooks: PrimaryReference<LawBook, LawBookQueryProxy>;
		get parent(): Partial<ForeignReference<District>> { return this.$parent; }
	children: PrimaryReference<District, DistrictQueryProxy>;
		bills: PrimaryReference<Bill, BillQueryProxy>;
		lawHouseSessions: PrimaryReference<LawHouseSession, LawHouseSessionQueryProxy>;
		billPrefix: string;
	courtCaseFormat: string;
	declare id: string;
	includeInMinimap: boolean;
	incorporation: Date;
	jurySize: number;
	lawBookFormat: string;
	maximumJurorOpinionSubmissions: number;
	name: string;
	parentId: string;
	
	$$meta = {
		source: "district",
		columns: {
			billPrefix: { type: "text", name: "bill_prefix" },
			courtCaseFormat: { type: "text", name: "court_case_format" },
			id: { type: "uuid", name: "id" },
			includeInMinimap: { type: "bool", name: "include_in_minimap" },
			incorporation: { type: "timestamp", name: "incorporation" },
			jurySize: { type: "int4", name: "jury_size" },
			lawBookFormat: { type: "text", name: "law_book_format" },
			maximumJurorOpinionSubmissions: { type: "int4", name: "maximum_juror_opinion_submissions" },
			name: { type: "text", name: "name" },
			parentId: { type: "uuid", name: "parent_id" }
		},
		get set(): DbSet<District, DistrictQueryProxy> { 
			return new DbSet<District, DistrictQueryProxy>(District, null);
		}
	};
	
	constructor() {
		super();
		
		this.boroughs = new PrimaryReference<Borough, BoroughQueryProxy>(this, "districtId", Borough);
		this.courtCases = new PrimaryReference<CourtCase, CourtCaseQueryProxy>(this, "jurisdictionId", CourtCase);
		this.rootLawBooks = new PrimaryReference<LawBook, LawBookQueryProxy>(this, "jurisdictionId", LawBook);
		this.$parent = new ForeignReference<District>(this, "parentId", District);
	this.children = new PrimaryReference<District, DistrictQueryProxy>(this, "parentId", District);
		this.bills = new PrimaryReference<Bill, BillQueryProxy>(this, "scopeId", Bill);
		this.lawHouseSessions = new PrimaryReference<LawHouseSession, LawHouseSessionQueryProxy>(this, "scopeId", LawHouseSession);
	}
	
	private $parent: ForeignReference<District>;

	set parent(value: Partial<ForeignReference<District>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.parentId = value.id as string;
		} else {
			this.parentId = null;
		}
	}

	
}
			
export class DwellingQueryProxy extends QueryProxy {
	get property(): Partial<PropertyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextReport(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextSummary(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextTagline(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get propertyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Dwelling extends Entity<DwellingQueryProxy> {
	tenants: PrimaryReference<Tenancy, TenancyQueryProxy>;
		get property(): Partial<ForeignReference<Property>> { return this.$property; }
	contextReport: string;
	contextSummary: string;
	contextTagline: string;
	created: Date;
	declare id: string;
	propertyId: string;
	
	$$meta = {
		source: "dwelling",
		columns: {
			contextReport: { type: "text", name: "context_report" },
			contextSummary: { type: "text", name: "context_summary" },
			contextTagline: { type: "text", name: "context_tagline" },
			created: { type: "timestamp", name: "created" },
			id: { type: "uuid", name: "id" },
			propertyId: { type: "uuid", name: "property_id" }
		},
		get set(): DbSet<Dwelling, DwellingQueryProxy> { 
			return new DbSet<Dwelling, DwellingQueryProxy>(Dwelling, null);
		}
	};
	
	constructor() {
		super();
		
		this.tenants = new PrimaryReference<Tenancy, TenancyQueryProxy>(this, "dwellingId", Tenancy);
		this.$property = new ForeignReference<Property>(this, "propertyId", Property);
	}
	
	private $property: ForeignReference<Property>;

	set property(value: Partial<ForeignReference<Property>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.propertyId = value.id as string;
		} else {
			this.propertyId = null;
		}
	}

	
}
			
export class EpochQueryProxy extends QueryProxy {
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get end(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get offset(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get rate(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get start(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Epoch extends Entity<EpochQueryProxy> {
	description: string;
	end: Date;
	declare id: string;
	name: string;
	offset: number;
	rate: number;
	start: Date;
	
	$$meta = {
		source: "epoch",
		columns: {
			description: { type: "text", name: "description" },
			end: { type: "timestamp", name: "end" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			offset: { type: "float4", name: "offset" },
			rate: { type: "float4", name: "rate" },
			start: { type: "timestamp", name: "start" }
		},
		get set(): DbSet<Epoch, EpochQueryProxy> { 
			return new DbSet<Epoch, EpochQueryProxy>(Epoch, null);
		}
	};
}
			
export class FilledSquareQueryProxy extends QueryProxy {
	get square(): Partial<SquareQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get squareId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class FilledSquare extends Entity<FilledSquareQueryProxy> {
	plots: PrimaryReference<FilledSquarePlot, FilledSquarePlotQueryProxy>;
		get square(): Partial<ForeignReference<Square>> { return this.$square; }
	created: Date;
	declare id: string;
	squareId: string;
	
	$$meta = {
		source: "filled_square",
		columns: {
			created: { type: "timestamp", name: "created" },
			id: { type: "uuid", name: "id" },
			squareId: { type: "uuid", name: "square_id" }
		},
		get set(): DbSet<FilledSquare, FilledSquareQueryProxy> { 
			return new DbSet<FilledSquare, FilledSquareQueryProxy>(FilledSquare, null);
		}
	};
	
	constructor() {
		super();
		
		this.plots = new PrimaryReference<FilledSquarePlot, FilledSquarePlotQueryProxy>(this, "filledSquareId", FilledSquarePlot);
		this.$square = new ForeignReference<Square>(this, "squareId", Square);
	}
	
	private $square: ForeignReference<Square>;

	set square(value: Partial<ForeignReference<Square>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.squareId = value.id as string;
		} else {
			this.squareId = null;
		}
	}

	
}
			
export class FilledSquarePlotQueryProxy extends QueryProxy {
	get filledSquare(): Partial<FilledSquareQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get filledSquareId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get maximumX(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get maximumY(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get minimumX(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get minimumY(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get shape(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class FilledSquarePlot extends Entity<FilledSquarePlotQueryProxy> {
	get filledSquare(): Partial<ForeignReference<FilledSquare>> { return this.$filledSquare; }
	filledSquareId: string;
	declare id: string;
	maximumX: number;
	maximumY: number;
	minimumX: number;
	minimumY: number;
	shape: string;
	
	$$meta = {
		source: "filled_square_plot",
		columns: {
			filledSquareId: { type: "uuid", name: "filled_square_id" },
			id: { type: "uuid", name: "id" },
			maximumX: { type: "float4", name: "maximum_x" },
			maximumY: { type: "float4", name: "maximum_y" },
			minimumX: { type: "float4", name: "minimum_x" },
			minimumY: { type: "float4", name: "minimum_y" },
			shape: { type: "text", name: "shape" }
		},
		get set(): DbSet<FilledSquarePlot, FilledSquarePlotQueryProxy> { 
			return new DbSet<FilledSquarePlot, FilledSquarePlotQueryProxy>(FilledSquarePlot, null);
		}
	};
	
	constructor() {
		super();
		
		this.$filledSquare = new ForeignReference<FilledSquare>(this, "filledSquareId", FilledSquare);
	}
	
	private $filledSquare: ForeignReference<FilledSquare>;

	set filledSquare(value: Partial<ForeignReference<FilledSquare>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.filledSquareId = value.id as string;
		} else {
			this.filledSquareId = null;
		}
	}

	
}
			
export class FilledStreetQueryProxy extends QueryProxy {
	get street(): Partial<StreetQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get streetId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class FilledStreet extends Entity<FilledStreetQueryProxy> {
	plots: PrimaryReference<FilledStreetPlot, FilledStreetPlotQueryProxy>;
		get street(): Partial<ForeignReference<Street>> { return this.$street; }
	created: Date;
	declare id: string;
	streetId: string;
	
	$$meta = {
		source: "filled_street",
		columns: {
			created: { type: "timestamp", name: "created" },
			id: { type: "uuid", name: "id" },
			streetId: { type: "uuid", name: "street_id" }
		},
		get set(): DbSet<FilledStreet, FilledStreetQueryProxy> { 
			return new DbSet<FilledStreet, FilledStreetQueryProxy>(FilledStreet, null);
		}
	};
	
	constructor() {
		super();
		
		this.plots = new PrimaryReference<FilledStreetPlot, FilledStreetPlotQueryProxy>(this, "filledStreetId", FilledStreetPlot);
		this.$street = new ForeignReference<Street>(this, "streetId", Street);
	}
	
	private $street: ForeignReference<Street>;

	set street(value: Partial<ForeignReference<Street>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.streetId = value.id as string;
		} else {
			this.streetId = null;
		}
	}

	
}
			
export class FilledStreetPlotQueryProxy extends QueryProxy {
	get filledStreet(): Partial<FilledStreetQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get filledStreetId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get maximumX(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get maximumY(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get minimumX(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get minimumY(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get shape(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class FilledStreetPlot extends Entity<FilledStreetPlotQueryProxy> {
	get filledStreet(): Partial<ForeignReference<FilledStreet>> { return this.$filledStreet; }
	filledStreetId: string;
	declare id: string;
	maximumX: number;
	maximumY: number;
	minimumX: number;
	minimumY: number;
	shape: string;
	
	$$meta = {
		source: "filled_street_plot",
		columns: {
			filledStreetId: { type: "uuid", name: "filled_street_id" },
			id: { type: "uuid", name: "id" },
			maximumX: { type: "float4", name: "maximum_x" },
			maximumY: { type: "float4", name: "maximum_y" },
			minimumX: { type: "float4", name: "minimum_x" },
			minimumY: { type: "float4", name: "minimum_y" },
			shape: { type: "text", name: "shape" }
		},
		get set(): DbSet<FilledStreetPlot, FilledStreetPlotQueryProxy> { 
			return new DbSet<FilledStreetPlot, FilledStreetPlotQueryProxy>(FilledStreetPlot, null);
		}
	};
	
	constructor() {
		super();
		
		this.$filledStreet = new ForeignReference<FilledStreet>(this, "filledStreetId", FilledStreet);
	}
	
	private $filledStreet: ForeignReference<FilledStreet>;

	set filledStreet(value: Partial<ForeignReference<FilledStreet>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.filledStreetId = value.id as string;
		} else {
			this.filledStreetId = null;
		}
	}

	
}
			
export class FilledWaterBodyQueryProxy extends QueryProxy {
	get waterBody(): Partial<WaterBodyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get waterBodyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class FilledWaterBody extends Entity<FilledWaterBodyQueryProxy> {
	plots: PrimaryReference<FilledWaterBodyPlot, FilledWaterBodyPlotQueryProxy>;
		get waterBody(): Partial<ForeignReference<WaterBody>> { return this.$waterBody; }
	created: Date;
	declare id: string;
	waterBodyId: string;
	
	$$meta = {
		source: "filled_water_body",
		columns: {
			created: { type: "timestamp", name: "created" },
			id: { type: "uuid", name: "id" },
			waterBodyId: { type: "uuid", name: "water_body_id" }
		},
		get set(): DbSet<FilledWaterBody, FilledWaterBodyQueryProxy> { 
			return new DbSet<FilledWaterBody, FilledWaterBodyQueryProxy>(FilledWaterBody, null);
		}
	};
	
	constructor() {
		super();
		
		this.plots = new PrimaryReference<FilledWaterBodyPlot, FilledWaterBodyPlotQueryProxy>(this, "filledWaterBodyId", FilledWaterBodyPlot);
		this.$waterBody = new ForeignReference<WaterBody>(this, "waterBodyId", WaterBody);
	}
	
	private $waterBody: ForeignReference<WaterBody>;

	set waterBody(value: Partial<ForeignReference<WaterBody>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.waterBodyId = value.id as string;
		} else {
			this.waterBodyId = null;
		}
	}

	
}
			
export class FilledWaterBodyPlotQueryProxy extends QueryProxy {
	get filledWaterBody(): Partial<FilledWaterBodyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get filledWaterBodyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get maximumX(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get maximumY(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get minimumX(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get minimumY(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get shape(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class FilledWaterBodyPlot extends Entity<FilledWaterBodyPlotQueryProxy> {
	get filledWaterBody(): Partial<ForeignReference<FilledWaterBody>> { return this.$filledWaterBody; }
	filledWaterBodyId: string;
	declare id: string;
	maximumX: number;
	maximumY: number;
	minimumX: number;
	minimumY: number;
	shape: string;
	
	$$meta = {
		source: "filled_water_body_plot",
		columns: {
			filledWaterBodyId: { type: "uuid", name: "filled_water_body_id" },
			id: { type: "uuid", name: "id" },
			maximumX: { type: "float4", name: "maximum_x" },
			maximumY: { type: "float4", name: "maximum_y" },
			minimumX: { type: "float4", name: "minimum_x" },
			minimumY: { type: "float4", name: "minimum_y" },
			shape: { type: "text", name: "shape" }
		},
		get set(): DbSet<FilledWaterBodyPlot, FilledWaterBodyPlotQueryProxy> { 
			return new DbSet<FilledWaterBodyPlot, FilledWaterBodyPlotQueryProxy>(FilledWaterBodyPlot, null);
		}
	};
	
	constructor() {
		super();
		
		this.$filledWaterBody = new ForeignReference<FilledWaterBody>(this, "filledWaterBodyId", FilledWaterBody);
	}
	
	private $filledWaterBody: ForeignReference<FilledWaterBody>;

	set filledWaterBody(value: Partial<ForeignReference<FilledWaterBody>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.filledWaterBodyId = value.id as string;
		} else {
			this.filledWaterBodyId = null;
		}
	}

	
}
			
export class HistoricListingGradeQueryProxy extends QueryProxy {
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get grade(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class HistoricListingGrade extends Entity<HistoricListingGradeQueryProxy> {
	listedProperties: PrimaryReference<Property, PropertyQueryProxy>;
		description: string;
	grade: number;
	declare id: string;
	name: string;
	
	$$meta = {
		source: "historic_listing_grade",
		columns: {
			description: { type: "text", name: "description" },
			grade: { type: "int4", name: "grade" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" }
		},
		get set(): DbSet<HistoricListingGrade, HistoricListingGradeQueryProxy> { 
			return new DbSet<HistoricListingGrade, HistoricListingGradeQueryProxy>(HistoricListingGrade, null);
		}
	};
	
	constructor() {
		super();
		
		this.listedProperties = new PrimaryReference<Property, PropertyQueryProxy>(this, "historicListingGradeId", Property);
	}
}
			
export class HistoricListingModifierQueryProxy extends QueryProxy {
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get shortName(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class HistoricListingModifier extends Entity<HistoricListingModifierQueryProxy> {
	listedProperties: PrimaryReference<PropertyHistoricListingModifier, PropertyHistoricListingModifierQueryProxy>;
		description: string;
	declare id: string;
	name: string;
	shortName: string;
	
	$$meta = {
		source: "historic_listing_modifier",
		columns: {
			description: { type: "text", name: "description" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			shortName: { type: "text", name: "short_name" }
		},
		get set(): DbSet<HistoricListingModifier, HistoricListingModifierQueryProxy> { 
			return new DbSet<HistoricListingModifier, HistoricListingModifierQueryProxy>(HistoricListingModifier, null);
		}
	};
	
	constructor() {
		super();
		
		this.listedProperties = new PrimaryReference<PropertyHistoricListingModifier, PropertyHistoricListingModifierQueryProxy>(this, "historicListingModifierId", PropertyHistoricListingModifier);
	}
}
			
export class ImpressionQueryProxy extends QueryProxy {
	get captured(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get image(): Partial<QueryBuffer> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get locationX(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get locationY(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get mimeType(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get title(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Impression extends Entity<ImpressionQueryProxy> {
	captured: Date;
	declare id: string;
	image: Buffer;
	locationX: number;
	locationY: number;
	mimeType: string;
	title: string;
	
	$$meta = {
		source: "impression",
		columns: {
			captured: { type: "timestamp", name: "captured" },
			id: { type: "uuid", name: "id" },
			image: { type: "bytea", name: "image" },
			locationX: { type: "float4", name: "location_x" },
			locationY: { type: "float4", name: "location_y" },
			mimeType: { type: "text", name: "mime_type" },
			title: { type: "text", name: "title" }
		},
		get set(): DbSet<Impression, ImpressionQueryProxy> { 
			return new DbSet<Impression, ImpressionQueryProxy>(Impression, null);
		}
	};
}
			
export class ItemContextQueryProxy extends QueryProxy {
	get attempted(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get context(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get dependencyComplete(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get depth(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get itemId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get summary(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tagline(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get updated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ItemContext extends Entity<ItemContextQueryProxy> {
	fragments: PrimaryReference<ItemContextFragment, ItemContextFragmentQueryProxy>;
		links: PrimaryReference<ItemContextLink, ItemContextLinkQueryProxy>;
		attempted: Date;
	context: string;
	dependencyComplete: boolean;
	depth: number;
	declare id: string;
	itemId: string;
	name: string;
	summary: string;
	tagline: string;
	updated: Date;
	
	$$meta = {
		source: "item_context",
		columns: {
			attempted: { type: "timestamp", name: "attempted" },
			context: { type: "text", name: "context" },
			dependencyComplete: { type: "bool", name: "dependency_complete" },
			depth: { type: "int4", name: "depth" },
			id: { type: "uuid", name: "id" },
			itemId: { type: "uuid", name: "item_id" },
			name: { type: "text", name: "name" },
			summary: { type: "text", name: "summary" },
			tagline: { type: "text", name: "tagline" },
			updated: { type: "timestamp", name: "updated" }
		},
		get set(): DbSet<ItemContext, ItemContextQueryProxy> { 
			return new DbSet<ItemContext, ItemContextQueryProxy>(ItemContext, null);
		}
	};
	
	constructor() {
		super();
		
		this.fragments = new PrimaryReference<ItemContextFragment, ItemContextFragmentQueryProxy>(this, "itemId", ItemContextFragment);
		this.links = new PrimaryReference<ItemContextLink, ItemContextLinkQueryProxy>(this, "sourceId", ItemContextLink);
	}
}
			
export class ItemContextFragmentQueryProxy extends QueryProxy {
	get item(): Partial<ItemContextQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get content(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get depth(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get itemId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get orderIndex(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get rank(): "far" | "near" | "primary" { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get title(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ItemContextFragment extends Entity<ItemContextFragmentQueryProxy> {
	get item(): Partial<ForeignReference<ItemContext>> { return this.$item; }
	content: string;
	depth: number;
	declare id: string;
	itemId: string;
	orderIndex: number;
	rank: ItemContextLinkRank;
	title: string;
	
	$$meta = {
		source: "item_context_fragment",
		columns: {
			content: { type: "text", name: "content" },
			depth: { type: "int4", name: "depth" },
			id: { type: "uuid", name: "id" },
			itemId: { type: "uuid", name: "item_id" },
			orderIndex: { type: "int4", name: "order_index" },
			rank: { type: "item_context_link_rank", name: "rank" },
			title: { type: "text", name: "title" }
		},
		get set(): DbSet<ItemContextFragment, ItemContextFragmentQueryProxy> { 
			return new DbSet<ItemContextFragment, ItemContextFragmentQueryProxy>(ItemContextFragment, null);
		}
	};
	
	constructor() {
		super();
		
		this.$item = new ForeignReference<ItemContext>(this, "itemId", ItemContext);
	}
	
	private $item: ForeignReference<ItemContext>;

	set item(value: Partial<ForeignReference<ItemContext>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.itemId = value.id as string;
		} else {
			this.itemId = null;
		}
	}

	
}
			
export class ItemContextLinkQueryProxy extends QueryProxy {
	get source(): Partial<ItemContextQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get target(): Partial<ItemContextQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get connection(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get distance(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get rank(): "far" | "near" | "primary" { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sourceId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get targetId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ItemContextLink extends Entity<ItemContextLinkQueryProxy> {
	get source(): Partial<ForeignReference<ItemContext>> { return this.$source; }
	get target(): Partial<ForeignReference<ItemContext>> { return this.$target; }
	connection: string;
	distance: number;
	declare id: string;
	rank: ItemContextLinkRank;
	sourceId: string;
	targetId: string;
	
	$$meta = {
		source: "item_context_link",
		columns: {
			connection: { type: "text", name: "connection" },
			distance: { type: "int4", name: "distance" },
			id: { type: "uuid", name: "id" },
			rank: { type: "item_context_link_rank", name: "rank" },
			sourceId: { type: "uuid", name: "source_id" },
			targetId: { type: "uuid", name: "target_id" }
		},
		get set(): DbSet<ItemContextLink, ItemContextLinkQueryProxy> { 
			return new DbSet<ItemContextLink, ItemContextLinkQueryProxy>(ItemContextLink, null);
		}
	};
	
	constructor() {
		super();
		
		this.$source = new ForeignReference<ItemContext>(this, "sourceId", ItemContext);
	this.$target = new ForeignReference<ItemContext>(this, "targetId", ItemContext);
	}
	
	private $source: ForeignReference<ItemContext>;

	set source(value: Partial<ForeignReference<ItemContext>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.sourceId = value.id as string;
		} else {
			this.sourceId = null;
		}
	}

	private $target: ForeignReference<ItemContext>;

	set target(value: Partial<ForeignReference<ItemContext>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.targetId = value.id as string;
		} else {
			this.targetId = null;
		}
	}

	
}
			
export class JurorQueryProxy extends QueryProxy {
	get courtCase(): Partial<CourtCaseQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get resident(): Partial<ResidentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get courtCaseId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get residentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Juror extends Entity<JurorQueryProxy> {
	get courtCase(): Partial<ForeignReference<CourtCase>> { return this.$courtCase; }
	thoughts: PrimaryReference<JurorThought, JurorThoughtQueryProxy>;
		get resident(): Partial<ForeignReference<Resident>> { return this.$resident; }
	submittedOpinions: PrimaryReference<JuryOpinion, JuryOpinionQueryProxy>;
		submittedVerdicts: PrimaryReference<JuryVerdict, JuryVerdictQueryProxy>;
		opinionVotes: PrimaryReference<JuryOpinionVote, JuryOpinionVoteQueryProxy>;
		verdictVotes: PrimaryReference<JuryVerdictVote, JuryVerdictVoteQueryProxy>;
		courtCaseId: string;
	declare id: string;
	residentId: string;
	
	$$meta = {
		source: "juror",
		columns: {
			courtCaseId: { type: "uuid", name: "court_case_id" },
			id: { type: "uuid", name: "id" },
			residentId: { type: "uuid", name: "resident_id" }
		},
		get set(): DbSet<Juror, JurorQueryProxy> { 
			return new DbSet<Juror, JurorQueryProxy>(Juror, null);
		}
	};
	
	constructor() {
		super();
		
		this.$courtCase = new ForeignReference<CourtCase>(this, "courtCaseId", CourtCase);
	this.thoughts = new PrimaryReference<JurorThought, JurorThoughtQueryProxy>(this, "jurorId", JurorThought);
		this.$resident = new ForeignReference<Resident>(this, "residentId", Resident);
	this.submittedOpinions = new PrimaryReference<JuryOpinion, JuryOpinionQueryProxy>(this, "submitterId", JuryOpinion);
		this.submittedVerdicts = new PrimaryReference<JuryVerdict, JuryVerdictQueryProxy>(this, "proposerId", JuryVerdict);
		this.opinionVotes = new PrimaryReference<JuryOpinionVote, JuryOpinionVoteQueryProxy>(this, "voterId", JuryOpinionVote);
		this.verdictVotes = new PrimaryReference<JuryVerdictVote, JuryVerdictVoteQueryProxy>(this, "voterId", JuryVerdictVote);
	}
	
	private $courtCase: ForeignReference<CourtCase>;

	set courtCase(value: Partial<ForeignReference<CourtCase>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.courtCaseId = value.id as string;
		} else {
			this.courtCaseId = null;
		}
	}

	private $resident: ForeignReference<Resident>;

	set resident(value: Partial<ForeignReference<Resident>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.residentId = value.id as string;
		} else {
			this.residentId = null;
		}
	}

	
}
			
export class JurorThoughtQueryProxy extends QueryProxy {
	get juror(): Partial<JurorQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get content(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get jurorId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get timestamp(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class JurorThought extends Entity<JurorThoughtQueryProxy> {
	get juror(): Partial<ForeignReference<Juror>> { return this.$juror; }
	content: string;
	declare id: string;
	jurorId: string;
	timestamp: Date;
	
	$$meta = {
		source: "juror_thought",
		columns: {
			content: { type: "text", name: "content" },
			id: { type: "uuid", name: "id" },
			jurorId: { type: "uuid", name: "juror_id" },
			timestamp: { type: "timestamp", name: "timestamp" }
		},
		get set(): DbSet<JurorThought, JurorThoughtQueryProxy> { 
			return new DbSet<JurorThought, JurorThoughtQueryProxy>(JurorThought, null);
		}
	};
	
	constructor() {
		super();
		
		this.$juror = new ForeignReference<Juror>(this, "jurorId", Juror);
	}
	
	private $juror: ForeignReference<Juror>;

	set juror(value: Partial<ForeignReference<Juror>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.jurorId = value.id as string;
		} else {
			this.jurorId = null;
		}
	}

	
}
			
export class JuryOpinionQueryProxy extends QueryProxy {
	get submitter(): Partial<JurorQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get content(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get submitted(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get submitterId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class JuryOpinion extends Entity<JuryOpinionQueryProxy> {
	votes: PrimaryReference<JuryOpinionVote, JuryOpinionVoteQueryProxy>;
		get submitter(): Partial<ForeignReference<Juror>> { return this.$submitter; }
	content: string;
	declare id: string;
	submitted: Date;
	submitterId: string;
	
	$$meta = {
		source: "jury_opinion",
		columns: {
			content: { type: "text", name: "content" },
			id: { type: "uuid", name: "id" },
			submitted: { type: "timestamp", name: "submitted" },
			submitterId: { type: "uuid", name: "submitter_id" }
		},
		get set(): DbSet<JuryOpinion, JuryOpinionQueryProxy> { 
			return new DbSet<JuryOpinion, JuryOpinionQueryProxy>(JuryOpinion, null);
		}
	};
	
	constructor() {
		super();
		
		this.votes = new PrimaryReference<JuryOpinionVote, JuryOpinionVoteQueryProxy>(this, "opinionId", JuryOpinionVote);
		this.$submitter = new ForeignReference<Juror>(this, "submitterId", Juror);
	}
	
	private $submitter: ForeignReference<Juror>;

	set submitter(value: Partial<ForeignReference<Juror>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.submitterId = value.id as string;
		} else {
			this.submitterId = null;
		}
	}

	
}
			
export class JuryOpinionVoteQueryProxy extends QueryProxy {
	get opinion(): Partial<JuryOpinionQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get voter(): Partial<JurorQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get accept(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get comment(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get opinionId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get voted(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get voterId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class JuryOpinionVote extends Entity<JuryOpinionVoteQueryProxy> {
	get opinion(): Partial<ForeignReference<JuryOpinion>> { return this.$opinion; }
	get voter(): Partial<ForeignReference<Juror>> { return this.$voter; }
	accept: boolean;
	comment: string;
	declare id: string;
	opinionId: string;
	voted: Date;
	voterId: string;
	
	$$meta = {
		source: "jury_opinion_vote",
		columns: {
			accept: { type: "bool", name: "accept" },
			comment: { type: "text", name: "comment" },
			id: { type: "uuid", name: "id" },
			opinionId: { type: "uuid", name: "opinion_id" },
			voted: { type: "timestamp", name: "voted" },
			voterId: { type: "uuid", name: "voter_id" }
		},
		get set(): DbSet<JuryOpinionVote, JuryOpinionVoteQueryProxy> { 
			return new DbSet<JuryOpinionVote, JuryOpinionVoteQueryProxy>(JuryOpinionVote, null);
		}
	};
	
	constructor() {
		super();
		
		this.$opinion = new ForeignReference<JuryOpinion>(this, "opinionId", JuryOpinion);
	this.$voter = new ForeignReference<Juror>(this, "voterId", Juror);
	}
	
	private $opinion: ForeignReference<JuryOpinion>;

	set opinion(value: Partial<ForeignReference<JuryOpinion>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.opinionId = value.id as string;
		} else {
			this.opinionId = null;
		}
	}

	private $voter: ForeignReference<Juror>;

	set voter(value: Partial<ForeignReference<Juror>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.voterId = value.id as string;
		} else {
			this.voterId = null;
		}
	}

	
}
			
export class JuryVerdictQueryProxy extends QueryProxy {
	get submitter(): Partial<JurorQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get proposed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get proposerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get verdict(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class JuryVerdict extends Entity<JuryVerdictQueryProxy> {
	get submitter(): Partial<ForeignReference<Juror>> { return this.$submitter; }
	votes: PrimaryReference<JuryVerdictVote, JuryVerdictVoteQueryProxy>;
		declare id: string;
	proposed: Date;
	proposerId: string;
	verdict: string;
	
	$$meta = {
		source: "jury_verdict",
		columns: {
			id: { type: "uuid", name: "id" },
			proposed: { type: "timestamp", name: "proposed" },
			proposerId: { type: "uuid", name: "proposer_id" },
			verdict: { type: "text", name: "verdict" }
		},
		get set(): DbSet<JuryVerdict, JuryVerdictQueryProxy> { 
			return new DbSet<JuryVerdict, JuryVerdictQueryProxy>(JuryVerdict, null);
		}
	};
	
	constructor() {
		super();
		
		this.$submitter = new ForeignReference<Juror>(this, "proposerId", Juror);
	this.votes = new PrimaryReference<JuryVerdictVote, JuryVerdictVoteQueryProxy>(this, "verdictId", JuryVerdictVote);
	}
	
	private $submitter: ForeignReference<Juror>;

	set submitter(value: Partial<ForeignReference<Juror>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.proposerId = value.id as string;
		} else {
			this.proposerId = null;
		}
	}

	
}
			
export class JuryVerdictVoteQueryProxy extends QueryProxy {
	get verdict(): Partial<JuryVerdictQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get voter(): Partial<JurorQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get accept(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get comment(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get verdictId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get voted(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get voterId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class JuryVerdictVote extends Entity<JuryVerdictVoteQueryProxy> {
	get verdict(): Partial<ForeignReference<JuryVerdict>> { return this.$verdict; }
	get voter(): Partial<ForeignReference<Juror>> { return this.$voter; }
	accept: boolean;
	comment: string;
	declare id: string;
	verdictId: string;
	voted: Date;
	voterId: string;
	
	$$meta = {
		source: "jury_verdict_vote",
		columns: {
			accept: { type: "bool", name: "accept" },
			comment: { type: "text", name: "comment" },
			id: { type: "uuid", name: "id" },
			verdictId: { type: "uuid", name: "verdict_id" },
			voted: { type: "timestamp", name: "voted" },
			voterId: { type: "uuid", name: "voter_id" }
		},
		get set(): DbSet<JuryVerdictVote, JuryVerdictVoteQueryProxy> { 
			return new DbSet<JuryVerdictVote, JuryVerdictVoteQueryProxy>(JuryVerdictVote, null);
		}
	};
	
	constructor() {
		super();
		
		this.$verdict = new ForeignReference<JuryVerdict>(this, "verdictId", JuryVerdict);
	this.$voter = new ForeignReference<Juror>(this, "voterId", Juror);
	}
	
	private $verdict: ForeignReference<JuryVerdict>;

	set verdict(value: Partial<ForeignReference<JuryVerdict>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.verdictId = value.id as string;
		} else {
			this.verdictId = null;
		}
	}

	private $voter: ForeignReference<Juror>;

	set voter(value: Partial<ForeignReference<Juror>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.voterId = value.id as string;
		} else {
			this.voterId = null;
		}
	}

	
}
			
export class LawQueryProxy extends QueryProxy {
	get book(): Partial<LawBookQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parent(): Partial<LawQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sourceOpinion(): Partial<JuryOpinionQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get bookId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get codified(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get identifier(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sourceOpinionId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get text(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Law extends Entity<LawQueryProxy> {
	get book(): Partial<ForeignReference<LawBook>> { return this.$book; }
	courtCaseReferences: PrimaryReference<CourtCaseReferenceLaw, CourtCaseReferenceLawQueryProxy>;
		get parent(): Partial<ForeignReference<Law>> { return this.$parent; }
	children: PrimaryReference<Law, LawQueryProxy>;
		get sourceOpinion(): Partial<ForeignReference<JuryOpinion>> { return this.$sourceOpinion; }
	bookId: string;
	codified: Date;
	declare id: string;
	identifier: string;
	parentId: string;
	sourceOpinionId: string;
	text: string;
	
	$$meta = {
		source: "law",
		columns: {
			bookId: { type: "uuid", name: "book_id" },
			codified: { type: "timestamp", name: "codified" },
			id: { type: "uuid", name: "id" },
			identifier: { type: "text", name: "identifier" },
			parentId: { type: "uuid", name: "parent_id" },
			sourceOpinionId: { type: "uuid", name: "source_opinion_id" },
			text: { type: "text", name: "text" }
		},
		get set(): DbSet<Law, LawQueryProxy> { 
			return new DbSet<Law, LawQueryProxy>(Law, null);
		}
	};
	
	constructor() {
		super();
		
		this.$book = new ForeignReference<LawBook>(this, "bookId", LawBook);
	this.courtCaseReferences = new PrimaryReference<CourtCaseReferenceLaw, CourtCaseReferenceLawQueryProxy>(this, "lawId", CourtCaseReferenceLaw);
		this.$parent = new ForeignReference<Law>(this, "parentId", Law);
	this.children = new PrimaryReference<Law, LawQueryProxy>(this, "parentId", Law);
		this.$sourceOpinion = new ForeignReference<JuryOpinion>(this, "sourceOpinionId", JuryOpinion);
	}
	
	private $book: ForeignReference<LawBook>;

	set book(value: Partial<ForeignReference<LawBook>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.bookId = value.id as string;
		} else {
			this.bookId = null;
		}
	}

	private $parent: ForeignReference<Law>;

	set parent(value: Partial<ForeignReference<Law>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.parentId = value.id as string;
		} else {
			this.parentId = null;
		}
	}

	private $sourceOpinion: ForeignReference<JuryOpinion>;

	set sourceOpinion(value: Partial<ForeignReference<JuryOpinion>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.sourceOpinionId = value.id as string;
		} else {
			this.sourceOpinionId = null;
		}
	}

	
}
			
export class LawBookQueryProxy extends QueryProxy {
	get jurisdiction(): Partial<DistrictQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parentBook(): Partial<LawBookQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get identifier(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get jurisdictionId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get title(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class LawBook extends Entity<LawBookQueryProxy> {
	rootLaws: PrimaryReference<Law, LawQueryProxy>;
		get jurisdiction(): Partial<ForeignReference<District>> { return this.$jurisdiction; }
	get parentBook(): Partial<ForeignReference<LawBook>> { return this.$parentBook; }
	childBooks: PrimaryReference<LawBook, LawBookQueryProxy>;
		declare id: string;
	identifier: string;
	jurisdictionId: string;
	parentId: string;
	title: string;
	
	$$meta = {
		source: "law_book",
		columns: {
			id: { type: "uuid", name: "id" },
			identifier: { type: "text", name: "identifier" },
			jurisdictionId: { type: "uuid", name: "jurisdiction_id" },
			parentId: { type: "uuid", name: "parent_id" },
			title: { type: "text", name: "title" }
		},
		get set(): DbSet<LawBook, LawBookQueryProxy> { 
			return new DbSet<LawBook, LawBookQueryProxy>(LawBook, null);
		}
	};
	
	constructor() {
		super();
		
		this.rootLaws = new PrimaryReference<Law, LawQueryProxy>(this, "bookId", Law);
		this.$jurisdiction = new ForeignReference<District>(this, "jurisdictionId", District);
	this.$parentBook = new ForeignReference<LawBook>(this, "parentId", LawBook);
	this.childBooks = new PrimaryReference<LawBook, LawBookQueryProxy>(this, "parentId", LawBook);
	}
	
	private $jurisdiction: ForeignReference<District>;

	set jurisdiction(value: Partial<ForeignReference<District>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.jurisdictionId = value.id as string;
		} else {
			this.jurisdictionId = null;
		}
	}

	private $parentBook: ForeignReference<LawBook>;

	set parentBook(value: Partial<ForeignReference<LawBook>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.parentId = value.id as string;
		} else {
			this.parentId = null;
		}
	}

	
}
			
export class LawHouseSessionQueryProxy extends QueryProxy {
	get scope(): Partial<DistrictQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get _Delete(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get ended(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get scopeId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get started(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class LawHouseSession extends Entity<LawHouseSessionQueryProxy> {
	get scope(): Partial<ForeignReference<District>> { return this.$scope; }
	protocol: PrimaryReference<LawHouseSessionProtocol, LawHouseSessionProtocolQueryProxy>;
		sessionaries: PrimaryReference<LawHouseSessionary, LawHouseSessionaryQueryProxy>;
		_Delete: boolean;
	ended: Date;
	declare id: string;
	scopeId: string;
	started: Date;
	
	$$meta = {
		source: "law_house_session",
		columns: {
			_Delete: { type: "bool", name: "__delete" },
			ended: { type: "timestamp", name: "ended" },
			id: { type: "uuid", name: "id" },
			scopeId: { type: "uuid", name: "scope_id" },
			started: { type: "timestamp", name: "started" }
		},
		get set(): DbSet<LawHouseSession, LawHouseSessionQueryProxy> { 
			return new DbSet<LawHouseSession, LawHouseSessionQueryProxy>(LawHouseSession, null);
		}
	};
	
	constructor() {
		super();
		
		this.$scope = new ForeignReference<District>(this, "scopeId", District);
	this.protocol = new PrimaryReference<LawHouseSessionProtocol, LawHouseSessionProtocolQueryProxy>(this, "sessionId", LawHouseSessionProtocol);
		this.sessionaries = new PrimaryReference<LawHouseSessionary, LawHouseSessionaryQueryProxy>(this, "sessionId", LawHouseSessionary);
	}
	
	private $scope: ForeignReference<District>;

	set scope(value: Partial<ForeignReference<District>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.scopeId = value.id as string;
		} else {
			this.scopeId = null;
		}
	}

	
}
			
export class LawHouseSessionProtocolQueryProxy extends QueryProxy {
	get person(): Partial<ResidentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get session(): Partial<LawHouseSessionQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get message(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get personId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get said(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sessionId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class LawHouseSessionProtocol extends Entity<LawHouseSessionProtocolQueryProxy> {
	get person(): Partial<ForeignReference<Resident>> { return this.$person; }
	get session(): Partial<ForeignReference<LawHouseSession>> { return this.$session; }
	declare id: string;
	message: string;
	personId: string;
	said: Date;
	sessionId: string;
	
	$$meta = {
		source: "law_house_session_protocol",
		columns: {
			id: { type: "uuid", name: "id" },
			message: { type: "text", name: "message" },
			personId: { type: "uuid", name: "person_id" },
			said: { type: "timestamp", name: "said" },
			sessionId: { type: "uuid", name: "session_id" }
		},
		get set(): DbSet<LawHouseSessionProtocol, LawHouseSessionProtocolQueryProxy> { 
			return new DbSet<LawHouseSessionProtocol, LawHouseSessionProtocolQueryProxy>(LawHouseSessionProtocol, null);
		}
	};
	
	constructor() {
		super();
		
		this.$person = new ForeignReference<Resident>(this, "personId", Resident);
	this.$session = new ForeignReference<LawHouseSession>(this, "sessionId", LawHouseSession);
	}
	
	private $person: ForeignReference<Resident>;

	set person(value: Partial<ForeignReference<Resident>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.personId = value.id as string;
		} else {
			this.personId = null;
		}
	}

	private $session: ForeignReference<LawHouseSession>;

	set session(value: Partial<ForeignReference<LawHouseSession>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.sessionId = value.id as string;
		} else {
			this.sessionId = null;
		}
	}

	
}
			
export class LawHouseSessionaryQueryProxy extends QueryProxy {
	get resident(): Partial<ResidentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get session(): Partial<LawHouseSessionQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get residentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sessionId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class LawHouseSessionary extends Entity<LawHouseSessionaryQueryProxy> {
	get resident(): Partial<ForeignReference<Resident>> { return this.$resident; }
	get session(): Partial<ForeignReference<LawHouseSession>> { return this.$session; }
	declare id: string;
	residentId: string;
	sessionId: string;
	
	$$meta = {
		source: "law_house_sessionary",
		columns: {
			id: { type: "uuid", name: "id" },
			residentId: { type: "uuid", name: "resident_id" },
			sessionId: { type: "uuid", name: "session_id" }
		},
		get set(): DbSet<LawHouseSessionary, LawHouseSessionaryQueryProxy> { 
			return new DbSet<LawHouseSessionary, LawHouseSessionaryQueryProxy>(LawHouseSessionary, null);
		}
	};
	
	constructor() {
		super();
		
		this.$resident = new ForeignReference<Resident>(this, "residentId", Resident);
	this.$session = new ForeignReference<LawHouseSession>(this, "sessionId", LawHouseSession);
	}
	
	private $resident: ForeignReference<Resident>;

	set resident(value: Partial<ForeignReference<Resident>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.residentId = value.id as string;
		} else {
			this.residentId = null;
		}
	}

	private $session: ForeignReference<LawHouseSession>;

	set session(value: Partial<ForeignReference<LawHouseSession>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.sessionId = value.id as string;
		} else {
			this.sessionId = null;
		}
	}

	
}
			
export class LegalDefinitionQueryProxy extends QueryProxy {
	get defined(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get definition(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class LegalDefinition extends Entity<LegalDefinitionQueryProxy> {
	courtCaseReferences: PrimaryReference<CourtCaseReferenceDefinition, CourtCaseReferenceDefinitionQueryProxy>;
		defined: Date;
	definition: string;
	declare id: string;
	name: string;
	
	$$meta = {
		source: "legal_definition",
		columns: {
			defined: { type: "timestamp", name: "defined" },
			definition: { type: "text", name: "definition" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" }
		},
		get set(): DbSet<LegalDefinition, LegalDefinitionQueryProxy> { 
			return new DbSet<LegalDefinition, LegalDefinitionQueryProxy>(LegalDefinition, null);
		}
	};
	
	constructor() {
		super();
		
		this.courtCaseReferences = new PrimaryReference<CourtCaseReferenceDefinition, CourtCaseReferenceDefinitionQueryProxy>(this, "definitionId", CourtCaseReferenceDefinition);
	}
}
			
export class LegalEntityQueryProxy extends QueryProxy {
	get borough(): Partial<BoroughQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get company(): Partial<CompanyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get resident(): Partial<ResidentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get boroughId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get companyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get referenceCount(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get residentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get state(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class LegalEntity extends Entity<LegalEntityQueryProxy> {
	asks: PrimaryReference<TradeAsk, TradeAskQueryProxy>;
		bids: PrimaryReference<TradeBid, TradeBidQueryProxy>;
		get borough(): Partial<ForeignReference<Borough>> { return this.$borough; }
	trades: PrimaryReference<Trade, TradeQueryProxy>;
		get company(): Partial<ForeignReference<Company>> { return this.$company; }
	boughtTransports: PrimaryReference<CommodityTransport, CommodityTransportQueryProxy>;
		oracleProposals: PrimaryReference<OracleProposal, OracleProposalQueryProxy>;
		operatedCargoRoutes: PrimaryReference<CargoRoute, CargoRouteQueryProxy>;
		operatedTrainRoutes: PrimaryReference<TrainRoute, TrainRouteQueryProxy>;
		stockSeeds: PrimaryReference<StockSeed, StockSeedQueryProxy>;
		productions: PrimaryReference<Production, ProductionQueryProxy>;
		get resident(): Partial<ForeignReference<Resident>> { return this.$resident; }
	boroughId: string;
	companyId: string;
	declare id: string;
	referenceCount: number;
	residentId: string;
	state: boolean;
	
	$$meta = {
		source: "legal_entity",
		columns: {
			boroughId: { type: "uuid", name: "borough_id" },
			companyId: { type: "uuid", name: "company_id" },
			id: { type: "uuid", name: "id" },
			referenceCount: { type: "int4", name: "reference_count" },
			residentId: { type: "uuid", name: "resident_id" },
			state: { type: "bool", name: "state" }
		},
		get set(): DbSet<LegalEntity, LegalEntityQueryProxy> { 
			return new DbSet<LegalEntity, LegalEntityQueryProxy>(LegalEntity, null);
		}
	};
	
	constructor() {
		super();
		
		this.asks = new PrimaryReference<TradeAsk, TradeAskQueryProxy>(this, "askerId", TradeAsk);
		this.bids = new PrimaryReference<TradeBid, TradeBidQueryProxy>(this, "bidderId", TradeBid);
		this.$borough = new ForeignReference<Borough>(this, "boroughId", Borough);
	this.trades = new PrimaryReference<Trade, TradeQueryProxy>(this, "buyerId", Trade);
		this.$company = new ForeignReference<Company>(this, "companyId", Company);
	this.boughtTransports = new PrimaryReference<CommodityTransport, CommodityTransportQueryProxy>(this, "customerId", CommodityTransport);
		this.oracleProposals = new PrimaryReference<OracleProposal, OracleProposalQueryProxy>(this, "entityId", OracleProposal);
		this.operatedCargoRoutes = new PrimaryReference<CargoRoute, CargoRouteQueryProxy>(this, "operatorId", CargoRoute);
		this.operatedTrainRoutes = new PrimaryReference<TrainRoute, TrainRouteQueryProxy>(this, "operatorId", TrainRoute);
		this.stockSeeds = new PrimaryReference<StockSeed, StockSeedQueryProxy>(this, "ownerId", StockSeed);
		this.productions = new PrimaryReference<Production, ProductionQueryProxy>(this, "producerId", Production);
		this.$resident = new ForeignReference<Resident>(this, "residentId", Resident);
	}
	
	private $borough: ForeignReference<Borough>;

	set borough(value: Partial<ForeignReference<Borough>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.boroughId = value.id as string;
		} else {
			this.boroughId = null;
		}
	}

	private $company: ForeignReference<Company>;

	set company(value: Partial<ForeignReference<Company>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.companyId = value.id as string;
		} else {
			this.companyId = null;
		}
	}

	private $resident: ForeignReference<Resident>;

	set resident(value: Partial<ForeignReference<Resident>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.residentId = value.id as string;
		} else {
			this.residentId = null;
		}
	}

	
}
			
export class LoreQueryProxy extends QueryProxy {
	get proposal(): Partial<LoreProposalQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get context(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get facts(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get proposalId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get source(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get timestamp(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get title(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Lore extends Entity<LoreQueryProxy> {
	expansionProposals: PrimaryReference<LoreProposal, LoreProposalQueryProxy>;
		queryReferences: PrimaryReference<LoreQuerySource, LoreQuerySourceQueryProxy>;
		get proposal(): Partial<ForeignReference<LoreProposal>> { return this.$proposal; }
	context: string;
	facts: string;
	declare id: string;
	proposalId: string;
	source: string;
	timestamp: Date;
	title: string;
	
	$$meta = {
		source: "lore",
		columns: {
			context: { type: "text", name: "context" },
			facts: { type: "text", name: "facts" },
			id: { type: "uuid", name: "id" },
			proposalId: { type: "uuid", name: "proposal_id" },
			source: { type: "uuid", name: "source" },
			timestamp: { type: "timestamp", name: "timestamp" },
			title: { type: "text", name: "title" }
		},
		get set(): DbSet<Lore, LoreQueryProxy> { 
			return new DbSet<Lore, LoreQueryProxy>(Lore, null);
		}
	};
	
	constructor() {
		super();
		
		this.expansionProposals = new PrimaryReference<LoreProposal, LoreProposalQueryProxy>(this, "baseLoreId", LoreProposal);
		this.queryReferences = new PrimaryReference<LoreQuerySource, LoreQuerySourceQueryProxy>(this, "sourceId", LoreQuerySource);
		this.$proposal = new ForeignReference<LoreProposal>(this, "proposalId", LoreProposal);
	}
	
	private $proposal: ForeignReference<LoreProposal>;

	set proposal(value: Partial<ForeignReference<LoreProposal>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.proposalId = value.id as string;
		} else {
			this.proposalId = null;
		}
	}

	
}
			
export class LoreProposalQueryProxy extends QueryProxy {
	get baseLore(): Partial<LoreQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get baseLoreId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get context(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get submitted(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get title(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get valid(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get validation(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class LoreProposal extends Entity<LoreProposalQueryProxy> {
	get baseLore(): Partial<ForeignReference<Lore>> { return this.$baseLore; }
	baseLoreId: string;
	context: string;
	declare id: string;
	submitted: Date;
	title: string;
	valid: boolean;
	validation: string;
	
	$$meta = {
		source: "lore_proposal",
		columns: {
			baseLoreId: { type: "uuid", name: "base_lore_id" },
			context: { type: "text", name: "context" },
			id: { type: "uuid", name: "id" },
			submitted: { type: "timestamp", name: "submitted" },
			title: { type: "text", name: "title" },
			valid: { type: "bool", name: "valid" },
			validation: { type: "text", name: "validation" }
		},
		get set(): DbSet<LoreProposal, LoreProposalQueryProxy> { 
			return new DbSet<LoreProposal, LoreProposalQueryProxy>(LoreProposal, null);
		}
	};
	
	constructor() {
		super();
		
		this.$baseLore = new ForeignReference<Lore>(this, "baseLoreId", Lore);
	}
	
	private $baseLore: ForeignReference<Lore>;

	set baseLore(value: Partial<ForeignReference<Lore>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.baseLoreId = value.id as string;
		} else {
			this.baseLoreId = null;
		}
	}

	
}
			
export class LoreQueryQueryProxy extends QueryProxy {
	get answer(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get asked(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get question(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class LoreQuery extends Entity<LoreQueryQueryProxy> {
	sources: PrimaryReference<LoreQuerySource, LoreQuerySourceQueryProxy>;
		answer: string;
	asked: Date;
	declare id: string;
	question: string;
	
	$$meta = {
		source: "lore_query",
		columns: {
			answer: { type: "text", name: "answer" },
			asked: { type: "timestamp", name: "asked" },
			id: { type: "uuid", name: "id" },
			question: { type: "text", name: "question" }
		},
		get set(): DbSet<LoreQuery, LoreQueryQueryProxy> { 
			return new DbSet<LoreQuery, LoreQueryQueryProxy>(LoreQuery, null);
		}
	};
	
	constructor() {
		super();
		
		this.sources = new PrimaryReference<LoreQuerySource, LoreQuerySourceQueryProxy>(this, "queryId", LoreQuerySource);
	}
}
			
export class LoreQuerySourceQueryProxy extends QueryProxy {
	get lore(): Partial<LoreQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get query(): Partial<LoreQueryQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get queryId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get relation(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sourceId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class LoreQuerySource extends Entity<LoreQuerySourceQueryProxy> {
	get lore(): Partial<ForeignReference<Lore>> { return this.$lore; }
	get query(): Partial<ForeignReference<LoreQuery>> { return this.$query; }
	declare id: string;
	queryId: string;
	relation: string;
	sourceId: string;
	
	$$meta = {
		source: "lore_query_source",
		columns: {
			id: { type: "uuid", name: "id" },
			queryId: { type: "uuid", name: "query_id" },
			relation: { type: "text", name: "relation" },
			sourceId: { type: "uuid", name: "source_id" }
		},
		get set(): DbSet<LoreQuerySource, LoreQuerySourceQueryProxy> { 
			return new DbSet<LoreQuerySource, LoreQuerySourceQueryProxy>(LoreQuerySource, null);
		}
	};
	
	constructor() {
		super();
		
		this.$lore = new ForeignReference<Lore>(this, "sourceId", Lore);
	this.$query = new ForeignReference<LoreQuery>(this, "queryId", LoreQuery);
	}
	
	private $lore: ForeignReference<Lore>;

	set lore(value: Partial<ForeignReference<Lore>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.sourceId = value.id as string;
		} else {
			this.sourceId = null;
		}
	}

	private $query: ForeignReference<LoreQuery>;

	set query(value: Partial<ForeignReference<LoreQuery>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.queryId = value.id as string;
		} else {
			this.queryId = null;
		}
	}

	
}
			
export class MapTileQueryProxy extends QueryProxy {
	get captured(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get changedBlocks(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get complete(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get hash(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get image(): Partial<QueryBuffer> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get regionX(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get regionY(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get type(): "night" | "overworld" { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class MapTile extends Entity<MapTileQueryProxy> {
	captured: Date;
	changedBlocks: string;
	complete: boolean;
	hash: string;
	declare id: string;
	image: Buffer;
	regionX: number;
	regionY: number;
	type: MapType;
	
	$$meta = {
		source: "map_tile",
		columns: {
			captured: { type: "timestamp", name: "captured" },
			changedBlocks: { type: "text", name: "changed_blocks" },
			complete: { type: "bool", name: "complete" },
			hash: { type: "text", name: "hash" },
			id: { type: "uuid", name: "id" },
			image: { type: "bytea", name: "image" },
			regionX: { type: "int4", name: "region_x" },
			regionY: { type: "int4", name: "region_y" },
			type: { type: "map_type", name: "type" }
		},
		get set(): DbSet<MapTile, MapTileQueryProxy> { 
			return new DbSet<MapTile, MapTileQueryProxy>(MapTile, null);
		}
	};
}
			
export class MarketCycleQueryProxy extends QueryProxy {
	get sponsor(): Partial<TokenSponsorQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get closed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get confidence(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get configuration(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get context(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get opened(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get outlook(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get riskAppetite(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get speculation(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sponsorId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get uncertainty(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class MarketCycle extends Entity<MarketCycleQueryProxy> {
	commodityRatings: PrimaryReference<CommodityRating, CommodityRatingQueryProxy>;
		segmentCycles: PrimaryReference<MarketSegmentCycle, MarketSegmentCycleQueryProxy>;
		innovations: PrimaryReference<Commodity, CommodityQueryProxy>;
		articles: PrimaryReference<Article, ArticleQueryProxy>;
		stockSeeds: PrimaryReference<StockSeed, StockSeedQueryProxy>;
		get sponsor(): Partial<ForeignReference<TokenSponsor>> { return this.$sponsor; }
	asks: PrimaryReference<TradeAsk, TradeAskQueryProxy>;
		bids: PrimaryReference<TradeBid, TradeBidQueryProxy>;
		trades: PrimaryReference<Trade, TradeQueryProxy>;
		closed: Date;
	confidence: number;
	configuration: string;
	context: string;
	declare id: string;
	opened: Date;
	outlook: number;
	riskAppetite: number;
	speculation: number;
	sponsorId: string;
	uncertainty: number;
	
	$$meta = {
		source: "market_cycle",
		columns: {
			closed: { type: "timestamp", name: "closed" },
			confidence: { type: "float4", name: "confidence" },
			configuration: { type: "text", name: "configuration" },
			context: { type: "text", name: "context" },
			id: { type: "uuid", name: "id" },
			opened: { type: "timestamp", name: "opened" },
			outlook: { type: "float4", name: "outlook" },
			riskAppetite: { type: "float4", name: "risk_appetite" },
			speculation: { type: "float4", name: "speculation" },
			sponsorId: { type: "uuid", name: "sponsor_id" },
			uncertainty: { type: "float4", name: "uncertainty" }
		},
		get set(): DbSet<MarketCycle, MarketCycleQueryProxy> { 
			return new DbSet<MarketCycle, MarketCycleQueryProxy>(MarketCycle, null);
		}
	};
	
	constructor() {
		super();
		
		this.commodityRatings = new PrimaryReference<CommodityRating, CommodityRatingQueryProxy>(this, "cycleId", CommodityRating);
		this.segmentCycles = new PrimaryReference<MarketSegmentCycle, MarketSegmentCycleQueryProxy>(this, "cycleId", MarketSegmentCycle);
		this.innovations = new PrimaryReference<Commodity, CommodityQueryProxy>(this, "innovationCycleId", Commodity);
		this.articles = new PrimaryReference<Article, ArticleQueryProxy>(this, "marketCycleId", Article);
		this.stockSeeds = new PrimaryReference<StockSeed, StockSeedQueryProxy>(this, "seedingCycleId", StockSeed);
		this.$sponsor = new ForeignReference<TokenSponsor>(this, "sponsorId", TokenSponsor);
	this.asks = new PrimaryReference<TradeAsk, TradeAskQueryProxy>(this, "tradeCycleId", TradeAsk);
		this.bids = new PrimaryReference<TradeBid, TradeBidQueryProxy>(this, "tradeCycleId", TradeBid);
		this.trades = new PrimaryReference<Trade, TradeQueryProxy>(this, "tradeCycleId", Trade);
	}
	
	private $sponsor: ForeignReference<TokenSponsor>;

	set sponsor(value: Partial<ForeignReference<TokenSponsor>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.sponsorId = value.id as string;
		} else {
			this.sponsorId = null;
		}
	}

	
}
			
export class MarketSegmentQueryProxy extends QueryProxy {
	get context(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class MarketSegment extends Entity<MarketSegmentQueryProxy> {
	commodityCategories: PrimaryReference<CommodityCategory, CommodityCategoryQueryProxy>;
		cycles: PrimaryReference<MarketSegmentCycle, MarketSegmentCycleQueryProxy>;
		context: string;
	description: string;
	declare id: string;
	name: string;
	tag: string;
	
	$$meta = {
		source: "market_segment",
		columns: {
			context: { type: "text", name: "context" },
			description: { type: "text", name: "description" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			tag: { type: "text", name: "tag" }
		},
		get set(): DbSet<MarketSegment, MarketSegmentQueryProxy> { 
			return new DbSet<MarketSegment, MarketSegmentQueryProxy>(MarketSegment, null);
		}
	};
	
	constructor() {
		super();
		
		this.commodityCategories = new PrimaryReference<CommodityCategory, CommodityCategoryQueryProxy>(this, "segmentId", CommodityCategory);
		this.cycles = new PrimaryReference<MarketSegmentCycle, MarketSegmentCycleQueryProxy>(this, "segmentId", MarketSegmentCycle);
	}
}
			
export class MarketSegmentCycleQueryProxy extends QueryProxy {
	get cycle(): Partial<MarketCycleQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get segment(): Partial<MarketSegmentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get closed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get context(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get cycleId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get opened(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get segmentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get summary(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class MarketSegmentCycle extends Entity<MarketSegmentCycleQueryProxy> {
	get cycle(): Partial<ForeignReference<MarketCycle>> { return this.$cycle; }
	get segment(): Partial<ForeignReference<MarketSegment>> { return this.$segment; }
	closed: Date;
	context: string;
	cycleId: string;
	declare id: string;
	opened: Date;
	segmentId: string;
	summary: string;
	
	$$meta = {
		source: "market_segment_cycle",
		columns: {
			closed: { type: "timestamp", name: "closed" },
			context: { type: "text", name: "context" },
			cycleId: { type: "uuid", name: "cycle_id" },
			id: { type: "uuid", name: "id" },
			opened: { type: "timestamp", name: "opened" },
			segmentId: { type: "uuid", name: "segment_id" },
			summary: { type: "text", name: "summary" }
		},
		get set(): DbSet<MarketSegmentCycle, MarketSegmentCycleQueryProxy> { 
			return new DbSet<MarketSegmentCycle, MarketSegmentCycleQueryProxy>(MarketSegmentCycle, null);
		}
	};
	
	constructor() {
		super();
		
		this.$cycle = new ForeignReference<MarketCycle>(this, "cycleId", MarketCycle);
	this.$segment = new ForeignReference<MarketSegment>(this, "segmentId", MarketSegment);
	}
	
	private $cycle: ForeignReference<MarketCycle>;

	set cycle(value: Partial<ForeignReference<MarketCycle>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.cycleId = value.id as string;
		} else {
			this.cycleId = null;
		}
	}

	private $segment: ForeignReference<MarketSegment>;

	set segment(value: Partial<ForeignReference<MarketSegment>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.segmentId = value.id as string;
		} else {
			this.segmentId = null;
		}
	}

	
}
			
export class MetricQueryProxy extends QueryProxy {
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Metric extends Entity<MetricQueryProxy> {
	values: PrimaryReference<MetricValue, MetricValueQueryProxy>;
		description: string;
	declare id: string;
	name: string;
	tag: string;
	
	$$meta = {
		source: "metric",
		columns: {
			description: { type: "text", name: "description" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			tag: { type: "text", name: "tag" }
		},
		get set(): DbSet<Metric, MetricQueryProxy> { 
			return new DbSet<Metric, MetricQueryProxy>(Metric, null);
		}
	};
	
	constructor() {
		super();
		
		this.values = new PrimaryReference<MetricValue, MetricValueQueryProxy>(this, "metricId", MetricValue);
	}
}
			
export class MetricValueQueryProxy extends QueryProxy {
	get metric(): Partial<MetricQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get elapsed(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get formatted(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get host(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get metricId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get updated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get value(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class MetricValue extends Entity<MetricValueQueryProxy> {
	get metric(): Partial<ForeignReference<Metric>> { return this.$metric; }
	elapsed: number;
	formatted: string;
	host: string;
	declare id: string;
	metricId: string;
	updated: Date;
	value: number;
	
	$$meta = {
		source: "metric_value",
		columns: {
			elapsed: { type: "int4", name: "elapsed" },
			formatted: { type: "text", name: "formatted" },
			host: { type: "text", name: "host" },
			id: { type: "uuid", name: "id" },
			metricId: { type: "uuid", name: "metric_id" },
			updated: { type: "timestamp", name: "updated" },
			value: { type: "float4", name: "value" }
		},
		get set(): DbSet<MetricValue, MetricValueQueryProxy> { 
			return new DbSet<MetricValue, MetricValueQueryProxy>(MetricValue, null);
		}
	};
	
	constructor() {
		super();
		
		this.$metric = new ForeignReference<Metric>(this, "metricId", Metric);
	}
	
	private $metric: ForeignReference<Metric>;

	set metric(value: Partial<ForeignReference<Metric>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.metricId = value.id as string;
		} else {
			this.metricId = null;
		}
	}

	
}
			
export class MilitaryFacilityQueryProxy extends QueryProxy {
	get property(): Partial<PropertyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get unit(): Partial<MilitaryUnitQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get closed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get opened(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get propertyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get unitId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class MilitaryFacility extends Entity<MilitaryFacilityQueryProxy> {
	get property(): Partial<ForeignReference<Property>> { return this.$property; }
	get unit(): Partial<ForeignReference<MilitaryUnit>> { return this.$unit; }
	closed: Date;
	declare id: string;
	name: string;
	opened: Date;
	propertyId: string;
	unitId: string;
	
	$$meta = {
		source: "military_facility",
		columns: {
			closed: { type: "timestamp", name: "closed" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			opened: { type: "timestamp", name: "opened" },
			propertyId: { type: "uuid", name: "property_id" },
			unitId: { type: "uuid", name: "unit_id" }
		},
		get set(): DbSet<MilitaryFacility, MilitaryFacilityQueryProxy> { 
			return new DbSet<MilitaryFacility, MilitaryFacilityQueryProxy>(MilitaryFacility, null);
		}
	};
	
	constructor() {
		super();
		
		this.$property = new ForeignReference<Property>(this, "propertyId", Property);
	this.$unit = new ForeignReference<MilitaryUnit>(this, "unitId", MilitaryUnit);
	}
	
	private $property: ForeignReference<Property>;

	set property(value: Partial<ForeignReference<Property>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.propertyId = value.id as string;
		} else {
			this.propertyId = null;
		}
	}

	private $unit: ForeignReference<MilitaryUnit>;

	set unit(value: Partial<ForeignReference<MilitaryUnit>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.unitId = value.id as string;
		} else {
			this.unitId = null;
		}
	}

	
}
			
export class MilitaryUnitQueryProxy extends QueryProxy {
	get parent(): Partial<MilitaryUnitQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get banner(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get code(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get disbanded(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class MilitaryUnit extends Entity<MilitaryUnitQueryProxy> {
	get parent(): Partial<ForeignReference<MilitaryUnit>> { return this.$parent; }
	subunits: PrimaryReference<MilitaryUnit, MilitaryUnitQueryProxy>;
		facilities: PrimaryReference<MilitaryFacility, MilitaryFacilityQueryProxy>;
		banner: string;
	code: string;
	created: Date;
	description: string;
	disbanded: Date;
	declare id: string;
	name: string;
	parentId: string;
	
	$$meta = {
		source: "military_unit",
		columns: {
			banner: { type: "text", name: "banner" },
			code: { type: "text", name: "code" },
			created: { type: "timestamp", name: "created" },
			description: { type: "text", name: "description" },
			disbanded: { type: "timestamp", name: "disbanded" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			parentId: { type: "uuid", name: "parent_id" }
		},
		get set(): DbSet<MilitaryUnit, MilitaryUnitQueryProxy> { 
			return new DbSet<MilitaryUnit, MilitaryUnitQueryProxy>(MilitaryUnit, null);
		}
	};
	
	constructor() {
		super();
		
		this.$parent = new ForeignReference<MilitaryUnit>(this, "parentId", MilitaryUnit);
	this.subunits = new PrimaryReference<MilitaryUnit, MilitaryUnitQueryProxy>(this, "parentId", MilitaryUnit);
		this.facilities = new PrimaryReference<MilitaryFacility, MilitaryFacilityQueryProxy>(this, "unitId", MilitaryFacility);
	}
	
	private $parent: ForeignReference<MilitaryUnit>;

	set parent(value: Partial<ForeignReference<MilitaryUnit>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.parentId = value.id as string;
		} else {
			this.parentId = null;
		}
	}

	
}
			
export class MovementQueryProxy extends QueryProxy {
	get player(): Partial<PlayerQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get driving(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get playerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get time(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get x(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get y(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Movement extends Entity<MovementQueryProxy> {
	get player(): Partial<ForeignReference<Player>> { return this.$player; }
	driving: boolean;
	declare id: string;
	playerId: string;
	time: Date;
	x: number;
	y: number;
	
	$$meta = {
		source: "movement",
		columns: {
			driving: { type: "bool", name: "driving" },
			id: { type: "uuid", name: "id" },
			playerId: { type: "uuid", name: "player_id" },
			time: { type: "timestamp", name: "time" },
			x: { type: "float4", name: "x" },
			y: { type: "float4", name: "y" }
		},
		get set(): DbSet<Movement, MovementQueryProxy> { 
			return new DbSet<Movement, MovementQueryProxy>(Movement, null);
		}
	};
	
	constructor() {
		super();
		
		this.$player = new ForeignReference<Player>(this, "playerId", Player);
	}
	
	private $player: ForeignReference<Player>;

	set player(value: Partial<ForeignReference<Player>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.playerId = value.id as string;
		} else {
			this.playerId = null;
		}
	}

	
}
			
export class OfficeQueryProxy extends QueryProxy {
	get company(): Partial<CompanyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get property(): Partial<PropertyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get closed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get companyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextReport(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextSummary(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextTagline(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get opened(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get propertyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Office extends Entity<OfficeQueryProxy> {
	get company(): Partial<ForeignReference<Company>> { return this.$company; }
	capacityGrants: PrimaryReference<OfficeCapacity, OfficeCapacityQueryProxy>;
		workOffers: PrimaryReference<WorkOffer, WorkOfferQueryProxy>;
		get property(): Partial<ForeignReference<Property>> { return this.$property; }
	closed: Date;
	companyId: string;
	contextReport: string;
	contextSummary: string;
	contextTagline: string;
	declare id: string;
	name: string;
	opened: Date;
	propertyId: string;
	
	$$meta = {
		source: "office",
		columns: {
			closed: { type: "timestamp", name: "closed" },
			companyId: { type: "uuid", name: "company_id" },
			contextReport: { type: "text", name: "context_report" },
			contextSummary: { type: "text", name: "context_summary" },
			contextTagline: { type: "text", name: "context_tagline" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			opened: { type: "timestamp", name: "opened" },
			propertyId: { type: "uuid", name: "property_id" }
		},
		get set(): DbSet<Office, OfficeQueryProxy> { 
			return new DbSet<Office, OfficeQueryProxy>(Office, null);
		}
	};
	
	constructor() {
		super();
		
		this.$company = new ForeignReference<Company>(this, "companyId", Company);
	this.capacityGrants = new PrimaryReference<OfficeCapacity, OfficeCapacityQueryProxy>(this, "officeId", OfficeCapacity);
		this.workOffers = new PrimaryReference<WorkOffer, WorkOfferQueryProxy>(this, "officeId", WorkOffer);
		this.$property = new ForeignReference<Property>(this, "propertyId", Property);
	}
	
	private $company: ForeignReference<Company>;

	set company(value: Partial<ForeignReference<Company>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.companyId = value.id as string;
		} else {
			this.companyId = null;
		}
	}

	private $property: ForeignReference<Property>;

	set property(value: Partial<ForeignReference<Property>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.propertyId = value.id as string;
		} else {
			this.propertyId = null;
		}
	}

	
}
			
export class OfficeCapacityQueryProxy extends QueryProxy {
	get office(): Partial<OfficeQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get issued(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get officeId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get size(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class OfficeCapacity extends Entity<OfficeCapacityQueryProxy> {
	get office(): Partial<ForeignReference<Office>> { return this.$office; }
	declare id: string;
	issued: Date;
	officeId: string;
	size: number;
	
	$$meta = {
		source: "office_capacity",
		columns: {
			id: { type: "uuid", name: "id" },
			issued: { type: "timestamp", name: "issued" },
			officeId: { type: "uuid", name: "office_id" },
			size: { type: "int4", name: "size" }
		},
		get set(): DbSet<OfficeCapacity, OfficeCapacityQueryProxy> { 
			return new DbSet<OfficeCapacity, OfficeCapacityQueryProxy>(OfficeCapacity, null);
		}
	};
	
	constructor() {
		super();
		
		this.$office = new ForeignReference<Office>(this, "officeId", Office);
	}
	
	private $office: ForeignReference<Office>;

	set office(value: Partial<ForeignReference<Office>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.officeId = value.id as string;
		} else {
			this.officeId = null;
		}
	}

	
}
			
export class OracleProposalQueryProxy extends QueryProxy {
	get entity(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get entityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get lore(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get proposed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get realistic(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get reviewed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class OracleProposal extends Entity<OracleProposalQueryProxy> {
	get entity(): Partial<ForeignReference<LegalEntity>> { return this.$entity; }
	articles: PrimaryReference<Article, ArticleQueryProxy>;
		entityId: string;
	declare id: string;
	lore: string;
	proposed: Date;
	realistic: boolean;
	reviewed: Date;
	
	$$meta = {
		source: "oracle_proposal",
		columns: {
			entityId: { type: "uuid", name: "entity_id" },
			id: { type: "uuid", name: "id" },
			lore: { type: "text", name: "lore" },
			proposed: { type: "timestamp", name: "proposed" },
			realistic: { type: "bool", name: "realistic" },
			reviewed: { type: "timestamp", name: "reviewed" }
		},
		get set(): DbSet<OracleProposal, OracleProposalQueryProxy> { 
			return new DbSet<OracleProposal, OracleProposalQueryProxy>(OracleProposal, null);
		}
	};
	
	constructor() {
		super();
		
		this.$entity = new ForeignReference<LegalEntity>(this, "entityId", LegalEntity);
	this.articles = new PrimaryReference<Article, ArticleQueryProxy>(this, "oracleProposalId", Article);
	}
	
	private $entity: ForeignReference<LegalEntity>;

	set entity(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.entityId = value.id as string;
		} else {
			this.entityId = null;
		}
	}

	
}
			
export class PlanQueryProxy extends QueryProxy {
	get author(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get authorId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get updated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Plan extends Entity<PlanQueryProxy> {
	get author(): Partial<ForeignReference<LegalEntity>> { return this.$author; }
	shapes: PrimaryReference<PlanShape, PlanShapeQueryProxy>;
		authorId: string;
	created: Date;
	description: string;
	declare id: string;
	name: string;
	tag: string;
	updated: Date;
	
	$$meta = {
		source: "plan",
		columns: {
			authorId: { type: "uuid", name: "author_id" },
			created: { type: "timestamp", name: "created" },
			description: { type: "text", name: "description" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			tag: { type: "text", name: "tag" },
			updated: { type: "timestamp", name: "updated" }
		},
		get set(): DbSet<Plan, PlanQueryProxy> { 
			return new DbSet<Plan, PlanQueryProxy>(Plan, null);
		}
	};
	
	constructor() {
		super();
		
		this.$author = new ForeignReference<LegalEntity>(this, "authorId", LegalEntity);
	this.shapes = new PrimaryReference<PlanShape, PlanShapeQueryProxy>(this, "planId", PlanShape);
	}
	
	private $author: ForeignReference<LegalEntity>;

	set author(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.authorId = value.id as string;
		} else {
			this.authorId = null;
		}
	}

	
}
			
export class PlanShapeQueryProxy extends QueryProxy {
	get plan(): Partial<PlanQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get archived(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get closed(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get fill(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get label(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get path(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get planId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get stroke(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class PlanShape extends Entity<PlanShapeQueryProxy> {
	get plan(): Partial<ForeignReference<Plan>> { return this.$plan; }
	archived: Date;
	closed: boolean;
	created: Date;
	fill: string;
	declare id: string;
	label: string;
	path: string;
	planId: string;
	stroke: string;
	
	$$meta = {
		source: "plan_shape",
		columns: {
			archived: { type: "timestamp", name: "archived" },
			closed: { type: "bool", name: "closed" },
			created: { type: "timestamp", name: "created" },
			fill: { type: "text", name: "fill" },
			id: { type: "uuid", name: "id" },
			label: { type: "text", name: "label" },
			path: { type: "text", name: "path" },
			planId: { type: "uuid", name: "plan_id" },
			stroke: { type: "text", name: "stroke" }
		},
		get set(): DbSet<PlanShape, PlanShapeQueryProxy> { 
			return new DbSet<PlanShape, PlanShapeQueryProxy>(PlanShape, null);
		}
	};
	
	constructor() {
		super();
		
		this.$plan = new ForeignReference<Plan>(this, "planId", Plan);
	}
	
	private $plan: ForeignReference<Plan>;

	set plan(value: Partial<ForeignReference<Plan>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.planId = value.id as string;
		} else {
			this.planId = null;
		}
	}

	
}
			
export class PlayerQueryProxy extends QueryProxy {
	get legalEntity(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get gameUuid(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get head(): Partial<QueryBuffer> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get legalEntityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get online(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get username(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get x(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get y(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Player extends Entity<PlayerQueryProxy> {
	get legalEntity(): Partial<ForeignReference<LegalEntity>> { return this.$legalEntity; }
	properties: PrimaryReference<Property, PropertyQueryProxy>;
		movements: PrimaryReference<Movement, MovementQueryProxy>;
		gameUuid: string;
	head: Buffer;
	declare id: string;
	legalEntityId: string;
	online: boolean;
	username: string;
	x: number;
	y: number;
	
	$$meta = {
		source: "player",
		columns: {
			gameUuid: { type: "text", name: "game_uuid" },
			head: { type: "bytea", name: "head" },
			id: { type: "uuid", name: "id" },
			legalEntityId: { type: "uuid", name: "legal_entity_id" },
			online: { type: "bool", name: "online" },
			username: { type: "text", name: "username" },
			x: { type: "float4", name: "x" },
			y: { type: "float4", name: "y" }
		},
		get set(): DbSet<Player, PlayerQueryProxy> { 
			return new DbSet<Player, PlayerQueryProxy>(Player, null);
		}
	};
	
	constructor() {
		super();
		
		this.$legalEntity = new ForeignReference<LegalEntity>(this, "legalEntityId", LegalEntity);
	this.properties = new PrimaryReference<Property, PropertyQueryProxy>(this, "playerOwnerId", Property);
		this.movements = new PrimaryReference<Movement, MovementQueryProxy>(this, "playerId", Movement);
	}
	
	private $legalEntity: ForeignReference<LegalEntity>;

	set legalEntity(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.legalEntityId = value.id as string;
		} else {
			this.legalEntityId = null;
		}
	}

	
}
			
export class PlotBoundaryQueryProxy extends QueryProxy {
	get property(): Partial<PropertyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get changeComment(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get propertyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get shape(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class PlotBoundary extends Entity<PlotBoundaryQueryProxy> {
	get property(): Partial<ForeignReference<Property>> { return this.$property; }
	changeComment: string;
	created: Date;
	declare id: string;
	propertyId: string;
	shape: string;
	
	$$meta = {
		source: "plot_boundary",
		columns: {
			changeComment: { type: "text", name: "change_comment" },
			created: { type: "timestamp", name: "created" },
			id: { type: "uuid", name: "id" },
			propertyId: { type: "uuid", name: "property_id" },
			shape: { type: "text", name: "shape" }
		},
		get set(): DbSet<PlotBoundary, PlotBoundaryQueryProxy> { 
			return new DbSet<PlotBoundary, PlotBoundaryQueryProxy>(PlotBoundary, null);
		}
	};
	
	constructor() {
		super();
		
		this.$property = new ForeignReference<Property>(this, "propertyId", Property);
	}
	
	private $property: ForeignReference<Property>;

	set property(value: Partial<ForeignReference<Property>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.propertyId = value.id as string;
		} else {
			this.propertyId = null;
		}
	}

	
}
			
export class PreloadedPageQueryProxy extends QueryProxy {
	get content(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get link(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get metadata(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get title(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get updated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class PreloadedPage extends Entity<PreloadedPageQueryProxy> {
	content: string;
	declare id: string;
	link: string;
	metadata: string;
	title: string;
	updated: Date;
	
	$$meta = {
		source: "preloaded_page",
		columns: {
			content: { type: "text", name: "content" },
			id: { type: "uuid", name: "id" },
			link: { type: "text", name: "link" },
			metadata: { type: "text", name: "metadata" },
			title: { type: "text", name: "title" },
			updated: { type: "timestamp", name: "updated" }
		},
		get set(): DbSet<PreloadedPage, PreloadedPageQueryProxy> { 
			return new DbSet<PreloadedPage, PreloadedPageQueryProxy>(PreloadedPage, null);
		}
	};
}
			
export class ProductionQueryProxy extends QueryProxy {
	get producer(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get cost(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get finished(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get producerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get skill(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get started(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get workerDays(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Production extends Entity<ProductionQueryProxy> {
	get producer(): Partial<ForeignReference<LegalEntity>> { return this.$producer; }
	inputs: PrimaryReference<ProductionInput, ProductionInputQueryProxy>;
		outputs: PrimaryReference<ProductionOutput, ProductionOutputQueryProxy>;
		workJobs: PrimaryReference<WorkJob, WorkJobQueryProxy>;
		cost: number;
	description: string;
	finished: Date;
	declare id: string;
	name: string;
	producerId: string;
	skill: string;
	started: Date;
	workerDays: number;
	
	$$meta = {
		source: "production",
		columns: {
			cost: { type: "float4", name: "cost" },
			description: { type: "text", name: "description" },
			finished: { type: "timestamp", name: "finished" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			producerId: { type: "uuid", name: "producer_id" },
			skill: { type: "text", name: "skill" },
			started: { type: "timestamp", name: "started" },
			workerDays: { type: "float4", name: "worker_days" }
		},
		get set(): DbSet<Production, ProductionQueryProxy> { 
			return new DbSet<Production, ProductionQueryProxy>(Production, null);
		}
	};
	
	constructor() {
		super();
		
		this.$producer = new ForeignReference<LegalEntity>(this, "producerId", LegalEntity);
	this.inputs = new PrimaryReference<ProductionInput, ProductionInputQueryProxy>(this, "productionId", ProductionInput);
		this.outputs = new PrimaryReference<ProductionOutput, ProductionOutputQueryProxy>(this, "productionId", ProductionOutput);
		this.workJobs = new PrimaryReference<WorkJob, WorkJobQueryProxy>(this, "productionId", WorkJob);
	}
	
	private $producer: ForeignReference<LegalEntity>;

	set producer(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.producerId = value.id as string;
		} else {
			this.producerId = null;
		}
	}

	
}
			
export class ProductionInputQueryProxy extends QueryProxy {
	get commodity(): Partial<CommodityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get production(): Partial<ProductionQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commodityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get productionId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get quantity(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get used(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ProductionInput extends Entity<ProductionInputQueryProxy> {
	get commodity(): Partial<ForeignReference<Commodity>> { return this.$commodity; }
	get production(): Partial<ForeignReference<Production>> { return this.$production; }
	commodityId: string;
	declare id: string;
	productionId: string;
	quantity: number;
	used: Date;
	
	$$meta = {
		source: "production_input",
		columns: {
			commodityId: { type: "uuid", name: "commodity_id" },
			id: { type: "uuid", name: "id" },
			productionId: { type: "uuid", name: "production_id" },
			quantity: { type: "float4", name: "quantity" },
			used: { type: "timestamp", name: "used" }
		},
		get set(): DbSet<ProductionInput, ProductionInputQueryProxy> { 
			return new DbSet<ProductionInput, ProductionInputQueryProxy>(ProductionInput, null);
		}
	};
	
	constructor() {
		super();
		
		this.$commodity = new ForeignReference<Commodity>(this, "commodityId", Commodity);
	this.$production = new ForeignReference<Production>(this, "productionId", Production);
	}
	
	private $commodity: ForeignReference<Commodity>;

	set commodity(value: Partial<ForeignReference<Commodity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.commodityId = value.id as string;
		} else {
			this.commodityId = null;
		}
	}

	private $production: ForeignReference<Production>;

	set production(value: Partial<ForeignReference<Production>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.productionId = value.id as string;
		} else {
			this.productionId = null;
		}
	}

	
}
			
export class ProductionOutputQueryProxy extends QueryProxy {
	get commodity(): Partial<CommodityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get production(): Partial<ProductionQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commodityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get productionId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get quantity(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ProductionOutput extends Entity<ProductionOutputQueryProxy> {
	get commodity(): Partial<ForeignReference<Commodity>> { return this.$commodity; }
	get production(): Partial<ForeignReference<Production>> { return this.$production; }
	commodityId: string;
	created: Date;
	declare id: string;
	productionId: string;
	quantity: number;
	
	$$meta = {
		source: "production_output",
		columns: {
			commodityId: { type: "uuid", name: "commodity_id" },
			created: { type: "timestamp", name: "created" },
			id: { type: "uuid", name: "id" },
			productionId: { type: "uuid", name: "production_id" },
			quantity: { type: "float4", name: "quantity" }
		},
		get set(): DbSet<ProductionOutput, ProductionOutputQueryProxy> { 
			return new DbSet<ProductionOutput, ProductionOutputQueryProxy>(ProductionOutput, null);
		}
	};
	
	constructor() {
		super();
		
		this.$commodity = new ForeignReference<Commodity>(this, "commodityId", Commodity);
	this.$production = new ForeignReference<Production>(this, "productionId", Production);
	}
	
	private $commodity: ForeignReference<Commodity>;

	set commodity(value: Partial<ForeignReference<Commodity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.commodityId = value.id as string;
		} else {
			this.commodityId = null;
		}
	}

	private $production: ForeignReference<Production>;

	set production(value: Partial<ForeignReference<Production>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.productionId = value.id as string;
		} else {
			this.productionId = null;
		}
	}

	
}
			
export class PropertyQueryProxy extends QueryProxy {
	get activePlotBoundary(): Partial<PlotBoundaryQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get borough(): Partial<BoroughQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get historicListingGrade(): Partial<HistoricListingGradeQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get owner(): Partial<PlayerQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get type(): Partial<PropertyTypeQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activePlotBoundaryId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get boroughId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get bounds(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get code(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get deactivated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get historicListingGradeId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get historicListingRegisteredAt(): Partial<QueryDate> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get playerOwnerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get reviewCompany(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get reviewPlot(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get reviewValue(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get typeId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Property extends Entity<PropertyQueryProxy> {
	get activePlotBoundary(): Partial<ForeignReference<PlotBoundary>> { return this.$activePlotBoundary; }
	get borough(): Partial<ForeignReference<Borough>> { return this.$borough; }
	get historicListingGrade(): Partial<ForeignReference<HistoricListingGrade>> { return this.$historicListingGrade; }
	get owner(): Partial<ForeignReference<Player>> { return this.$owner; }
	buildings: PrimaryReference<Building, BuildingQueryProxy>;
		dwellings: PrimaryReference<Dwelling, DwellingQueryProxy>;
		historicListingModifiers: PrimaryReference<PropertyHistoricListingModifier, PropertyHistoricListingModifierQueryProxy>;
		militaryFacilities: PrimaryReference<MilitaryFacility, MilitaryFacilityQueryProxy>;
		offices: PrimaryReference<Office, OfficeQueryProxy>;
		owners: PrimaryReference<PropertyOwner, PropertyOwnerQueryProxy>;
		plotBoundaries: PrimaryReference<PlotBoundary, PlotBoundaryQueryProxy>;
		trainStations: PrimaryReference<TrainStation, TrainStationQueryProxy>;
		get type(): Partial<ForeignReference<PropertyType>> { return this.$type; }
	activePlotBoundaryId: string;
	boroughId: string;
	bounds: string;
	code: string;
	created: Date;
	deactivated: Date;
	historicListingGradeId: string;
	historicListingRegisteredAt: Date;
	declare id: string;
	name: string;
	playerOwnerId: string;
	reviewCompany: boolean;
	reviewPlot: boolean;
	reviewValue: boolean;
	typeId: string;
	
	$$meta = {
		source: "property",
		columns: {
			activePlotBoundaryId: { type: "uuid", name: "active_plot_boundary_id" },
			boroughId: { type: "uuid", name: "borough_id" },
			bounds: { type: "text", name: "bounds" },
			code: { type: "text", name: "code" },
			created: { type: "timestamp", name: "created" },
			deactivated: { type: "timestamp", name: "deactivated" },
			historicListingGradeId: { type: "uuid", name: "historic_listing_grade_id" },
			historicListingRegisteredAt: { type: "date", name: "historic_listing_registered_at" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			playerOwnerId: { type: "uuid", name: "player_owner_id" },
			reviewCompany: { type: "bool", name: "review_company" },
			reviewPlot: { type: "bool", name: "review_plot" },
			reviewValue: { type: "bool", name: "review_value" },
			typeId: { type: "uuid", name: "type_id" }
		},
		get set(): DbSet<Property, PropertyQueryProxy> { 
			return new DbSet<Property, PropertyQueryProxy>(Property, null);
		}
	};
	
	constructor() {
		super();
		
		this.$activePlotBoundary = new ForeignReference<PlotBoundary>(this, "activePlotBoundaryId", PlotBoundary);
	this.$borough = new ForeignReference<Borough>(this, "boroughId", Borough);
	this.$historicListingGrade = new ForeignReference<HistoricListingGrade>(this, "historicListingGradeId", HistoricListingGrade);
	this.$owner = new ForeignReference<Player>(this, "playerOwnerId", Player);
	this.buildings = new PrimaryReference<Building, BuildingQueryProxy>(this, "propertyId", Building);
		this.dwellings = new PrimaryReference<Dwelling, DwellingQueryProxy>(this, "propertyId", Dwelling);
		this.historicListingModifiers = new PrimaryReference<PropertyHistoricListingModifier, PropertyHistoricListingModifierQueryProxy>(this, "propertyId", PropertyHistoricListingModifier);
		this.militaryFacilities = new PrimaryReference<MilitaryFacility, MilitaryFacilityQueryProxy>(this, "propertyId", MilitaryFacility);
		this.offices = new PrimaryReference<Office, OfficeQueryProxy>(this, "propertyId", Office);
		this.owners = new PrimaryReference<PropertyOwner, PropertyOwnerQueryProxy>(this, "propertyId", PropertyOwner);
		this.plotBoundaries = new PrimaryReference<PlotBoundary, PlotBoundaryQueryProxy>(this, "propertyId", PlotBoundary);
		this.trainStations = new PrimaryReference<TrainStation, TrainStationQueryProxy>(this, "propertyId", TrainStation);
		this.$type = new ForeignReference<PropertyType>(this, "typeId", PropertyType);
	}
	
	private $activePlotBoundary: ForeignReference<PlotBoundary>;

	set activePlotBoundary(value: Partial<ForeignReference<PlotBoundary>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.activePlotBoundaryId = value.id as string;
		} else {
			this.activePlotBoundaryId = null;
		}
	}

	private $borough: ForeignReference<Borough>;

	set borough(value: Partial<ForeignReference<Borough>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.boroughId = value.id as string;
		} else {
			this.boroughId = null;
		}
	}

	private $historicListingGrade: ForeignReference<HistoricListingGrade>;

	set historicListingGrade(value: Partial<ForeignReference<HistoricListingGrade>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.historicListingGradeId = value.id as string;
		} else {
			this.historicListingGradeId = null;
		}
	}

	private $owner: ForeignReference<Player>;

	set owner(value: Partial<ForeignReference<Player>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.playerOwnerId = value.id as string;
		} else {
			this.playerOwnerId = null;
		}
	}

	private $type: ForeignReference<PropertyType>;

	set type(value: Partial<ForeignReference<PropertyType>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.typeId = value.id as string;
		} else {
			this.typeId = null;
		}
	}

	
}
			
export class PropertyHistoricListingModifierQueryProxy extends QueryProxy {
	get historicListingModifier(): Partial<HistoricListingModifierQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get property(): Partial<PropertyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get historicListingModifierId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get propertyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class PropertyHistoricListingModifier extends Entity<PropertyHistoricListingModifierQueryProxy> {
	get historicListingModifier(): Partial<ForeignReference<HistoricListingModifier>> { return this.$historicListingModifier; }
	get property(): Partial<ForeignReference<Property>> { return this.$property; }
	historicListingModifierId: string;
	declare id: string;
	propertyId: string;
	
	$$meta = {
		source: "property_historic_listing_modifier",
		columns: {
			historicListingModifierId: { type: "uuid", name: "historic_listing_modifier_id" },
			id: { type: "uuid", name: "id" },
			propertyId: { type: "uuid", name: "property_id" }
		},
		get set(): DbSet<PropertyHistoricListingModifier, PropertyHistoricListingModifierQueryProxy> { 
			return new DbSet<PropertyHistoricListingModifier, PropertyHistoricListingModifierQueryProxy>(PropertyHistoricListingModifier, null);
		}
	};
	
	constructor() {
		super();
		
		this.$historicListingModifier = new ForeignReference<HistoricListingModifier>(this, "historicListingModifierId", HistoricListingModifier);
	this.$property = new ForeignReference<Property>(this, "propertyId", Property);
	}
	
	private $historicListingModifier: ForeignReference<HistoricListingModifier>;

	set historicListingModifier(value: Partial<ForeignReference<HistoricListingModifier>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.historicListingModifierId = value.id as string;
		} else {
			this.historicListingModifierId = null;
		}
	}

	private $property: ForeignReference<Property>;

	set property(value: Partial<ForeignReference<Property>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.propertyId = value.id as string;
		} else {
			this.propertyId = null;
		}
	}

	
}
			
export class PropertyOwnerQueryProxy extends QueryProxy {
	get aquiredValuation(): Partial<ValuationQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get owner(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get property(): Partial<PropertyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get aquired(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get aquiredValuationId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get ownerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get propertyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get share(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sold(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class PropertyOwner extends Entity<PropertyOwnerQueryProxy> {
	get aquiredValuation(): Partial<ForeignReference<Valuation>> { return this.$aquiredValuation; }
	get owner(): Partial<ForeignReference<LegalEntity>> { return this.$owner; }
	get property(): Partial<ForeignReference<Property>> { return this.$property; }
	aquired: Date;
	aquiredValuationId: string;
	declare id: string;
	ownerId: string;
	propertyId: string;
	share: number;
	sold: Date;
	
	$$meta = {
		source: "property_owner",
		columns: {
			aquired: { type: "timestamp", name: "aquired" },
			aquiredValuationId: { type: "uuid", name: "aquired_valuation_id" },
			id: { type: "uuid", name: "id" },
			ownerId: { type: "uuid", name: "owner_id" },
			propertyId: { type: "uuid", name: "property_id" },
			share: { type: "float4", name: "share" },
			sold: { type: "timestamp", name: "sold" }
		},
		get set(): DbSet<PropertyOwner, PropertyOwnerQueryProxy> { 
			return new DbSet<PropertyOwner, PropertyOwnerQueryProxy>(PropertyOwner, null);
		}
	};
	
	constructor() {
		super();
		
		this.$aquiredValuation = new ForeignReference<Valuation>(this, "aquiredValuationId", Valuation);
	this.$owner = new ForeignReference<LegalEntity>(this, "ownerId", LegalEntity);
	this.$property = new ForeignReference<Property>(this, "propertyId", Property);
	}
	
	private $aquiredValuation: ForeignReference<Valuation>;

	set aquiredValuation(value: Partial<ForeignReference<Valuation>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.aquiredValuationId = value.id as string;
		} else {
			this.aquiredValuationId = null;
		}
	}

	private $owner: ForeignReference<LegalEntity>;

	set owner(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.ownerId = value.id as string;
		} else {
			this.ownerId = null;
		}
	}

	private $property: ForeignReference<Property>;

	set property(value: Partial<ForeignReference<Property>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.propertyId = value.id as string;
		} else {
			this.propertyId = null;
		}
	}

	
}
			
export class PropertyTypeQueryProxy extends QueryProxy {
	get code(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get color(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class PropertyType extends Entity<PropertyTypeQueryProxy> {
	properties: PrimaryReference<Property, PropertyQueryProxy>;
		code: string;
	color: string;
	declare id: string;
	name: string;
	
	$$meta = {
		source: "property_type",
		columns: {
			code: { type: "text", name: "code" },
			color: { type: "text", name: "color" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" }
		},
		get set(): DbSet<PropertyType, PropertyTypeQueryProxy> { 
			return new DbSet<PropertyType, PropertyTypeQueryProxy>(PropertyType, null);
		}
	};
	
	constructor() {
		super();
		
		this.properties = new PrimaryReference<Property, PropertyQueryProxy>(this, "typeId", Property);
	}
}
			
export class PublicationQueryProxy extends QueryProxy {
	get company(): Partial<CompanyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get companyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get incorporation(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get marketReportStandpoint(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get writingStyle(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Publication extends Entity<PublicationQueryProxy> {
	get company(): Partial<ForeignReference<Company>> { return this.$company; }
	articles: PrimaryReference<Article, ArticleQueryProxy>;
		companyId: string;
	description: string;
	declare id: string;
	incorporation: Date;
	marketReportStandpoint: string;
	name: string;
	tag: string;
	writingStyle: string;
	
	$$meta = {
		source: "publication",
		columns: {
			companyId: { type: "uuid", name: "company_id" },
			description: { type: "text", name: "description" },
			id: { type: "uuid", name: "id" },
			incorporation: { type: "timestamp", name: "incorporation" },
			marketReportStandpoint: { type: "text", name: "market_report_standpoint" },
			name: { type: "text", name: "name" },
			tag: { type: "text", name: "tag" },
			writingStyle: { type: "text", name: "writing_style" }
		},
		get set(): DbSet<Publication, PublicationQueryProxy> { 
			return new DbSet<Publication, PublicationQueryProxy>(Publication, null);
		}
	};
	
	constructor() {
		super();
		
		this.$company = new ForeignReference<Company>(this, "companyId", Company);
	this.articles = new PrimaryReference<Article, ArticleQueryProxy>(this, "publicationId", Article);
	}
	
	private $company: ForeignReference<Company>;

	set company(value: Partial<ForeignReference<Company>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.companyId = value.id as string;
		} else {
			this.companyId = null;
		}
	}

	
}
			
export class ResidentQueryProxy extends QueryProxy {
	get figure(): Partial<ResidentFigureQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get mainTenancy(): Partial<TenancyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get assessed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get biography(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get birthday(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get compassEconomic(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get compassSocial(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextReport(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextSummary(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get contextTagline(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get coreValues(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get deceased(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get familyName(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get fate(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get figureId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get generated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get givenName(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get mainTenancyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get politicalSetting(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get secret(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Resident extends Entity<ResidentQueryProxy> {
	articleOpinions: PrimaryReference<ArticleOpinion, ArticleOpinionQueryProxy>;
		get figure(): Partial<ForeignReference<ResidentFigure>> { return this.$figure; }
	tenancies: PrimaryReference<Tenancy, TenancyQueryProxy>;
		get mainTenancy(): Partial<ForeignReference<Tenancy>> { return this.$mainTenancy; }
	appointedLawHouseSessions: PrimaryReference<LawHouseSessionary, LawHouseSessionaryQueryProxy>;
		assessments: PrimaryReference<ResidentAssessment, ResidentAssessmentQueryProxy>;
		chats: PrimaryReference<Chat, ChatQueryProxy>;
		jurySummons: PrimaryReference<Juror, JurorQueryProxy>;
		votes: PrimaryReference<Vote, VoteQueryProxy>;
		workContracts: PrimaryReference<WorkContract, WorkContractQueryProxy>;
		workJobs: PrimaryReference<WorkJob, WorkJobQueryProxy>;
		assessed: Date;
	biography: string;
	birthday: Date;
	compassEconomic: number;
	compassSocial: number;
	contextReport: string;
	contextSummary: string;
	contextTagline: string;
	coreValues: string;
	deceased: Date;
	familyName: string;
	fate: string;
	figureId: string;
	generated: Date;
	givenName: string;
	declare id: string;
	mainTenancyId: string;
	politicalSetting: string;
	secret: string;
	tag: string;
	
	$$meta = {
		source: "resident",
		columns: {
			assessed: { type: "timestamp", name: "assessed" },
			biography: { type: "text", name: "biography" },
			birthday: { type: "timestamp", name: "birthday" },
			compassEconomic: { type: "float4", name: "compass_economic" },
			compassSocial: { type: "float4", name: "compass_social" },
			contextReport: { type: "text", name: "context_report" },
			contextSummary: { type: "text", name: "context_summary" },
			contextTagline: { type: "text", name: "context_tagline" },
			coreValues: { type: "text", name: "core_values" },
			deceased: { type: "timestamp", name: "deceased" },
			familyName: { type: "text", name: "family_name" },
			fate: { type: "text", name: "fate" },
			figureId: { type: "uuid", name: "figure_id" },
			generated: { type: "timestamp", name: "generated" },
			givenName: { type: "text", name: "given_name" },
			id: { type: "uuid", name: "id" },
			mainTenancyId: { type: "uuid", name: "main_tenancy_id" },
			politicalSetting: { type: "text", name: "political_setting" },
			secret: { type: "text", name: "secret" },
			tag: { type: "text", name: "tag" }
		},
		get set(): DbSet<Resident, ResidentQueryProxy> { 
			return new DbSet<Resident, ResidentQueryProxy>(Resident, null);
		}
	};
	
	constructor() {
		super();
		
		this.articleOpinions = new PrimaryReference<ArticleOpinion, ArticleOpinionQueryProxy>(this, "authorId", ArticleOpinion);
		this.$figure = new ForeignReference<ResidentFigure>(this, "figureId", ResidentFigure);
	this.tenancies = new PrimaryReference<Tenancy, TenancyQueryProxy>(this, "inhabitantId", Tenancy);
		this.$mainTenancy = new ForeignReference<Tenancy>(this, "mainTenancyId", Tenancy);
	this.appointedLawHouseSessions = new PrimaryReference<LawHouseSessionary, LawHouseSessionaryQueryProxy>(this, "residentId", LawHouseSessionary);
		this.assessments = new PrimaryReference<ResidentAssessment, ResidentAssessmentQueryProxy>(this, "residentId", ResidentAssessment);
		this.chats = new PrimaryReference<Chat, ChatQueryProxy>(this, "residentId", Chat);
		this.jurySummons = new PrimaryReference<Juror, JurorQueryProxy>(this, "residentId", Juror);
		this.votes = new PrimaryReference<Vote, VoteQueryProxy>(this, "residentId", Vote);
		this.workContracts = new PrimaryReference<WorkContract, WorkContractQueryProxy>(this, "workerId", WorkContract);
		this.workJobs = new PrimaryReference<WorkJob, WorkJobQueryProxy>(this, "workerId", WorkJob);
	}
	
	private $figure: ForeignReference<ResidentFigure>;

	set figure(value: Partial<ForeignReference<ResidentFigure>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.figureId = value.id as string;
		} else {
			this.figureId = null;
		}
	}

	private $mainTenancy: ForeignReference<Tenancy>;

	set mainTenancy(value: Partial<ForeignReference<Tenancy>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.mainTenancyId = value.id as string;
		} else {
			this.mainTenancyId = null;
		}
	}

	
}
			
export class ResidentAssessmentQueryProxy extends QueryProxy {
	get parameter(): Partial<ResidentAssessmentParameterQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get resident(): Partial<ResidentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get assessed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get confidence(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get residentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get value(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ResidentAssessment extends Entity<ResidentAssessmentQueryProxy> {
	get parameter(): Partial<ForeignReference<ResidentAssessmentParameter>> { return this.$parameter; }
	get resident(): Partial<ForeignReference<Resident>> { return this.$resident; }
	assessed: Date;
	confidence: number;
	declare id: string;
	parameterId: string;
	residentId: string;
	value: number;
	
	$$meta = {
		source: "resident_assessment",
		columns: {
			assessed: { type: "timestamp", name: "assessed" },
			confidence: { type: "float4", name: "confidence" },
			id: { type: "uuid", name: "id" },
			parameterId: { type: "uuid", name: "parameter_id" },
			residentId: { type: "uuid", name: "resident_id" },
			value: { type: "float4", name: "value" }
		},
		get set(): DbSet<ResidentAssessment, ResidentAssessmentQueryProxy> { 
			return new DbSet<ResidentAssessment, ResidentAssessmentQueryProxy>(ResidentAssessment, null);
		}
	};
	
	constructor() {
		super();
		
		this.$parameter = new ForeignReference<ResidentAssessmentParameter>(this, "parameterId", ResidentAssessmentParameter);
	this.$resident = new ForeignReference<Resident>(this, "residentId", Resident);
	}
	
	private $parameter: ForeignReference<ResidentAssessmentParameter>;

	set parameter(value: Partial<ForeignReference<ResidentAssessmentParameter>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.parameterId = value.id as string;
		} else {
			this.parameterId = null;
		}
	}

	private $resident: ForeignReference<Resident>;

	set resident(value: Partial<ForeignReference<Resident>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.residentId = value.id as string;
		} else {
			this.residentId = null;
		}
	}

	
}
			
export class ResidentAssessmentParameterQueryProxy extends QueryProxy {
	get high(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get low(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get prompt(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ResidentAssessmentParameter extends Entity<ResidentAssessmentParameterQueryProxy> {
	assessments: PrimaryReference<ResidentAssessment, ResidentAssessmentQueryProxy>;
		high: string;
	declare id: string;
	low: string;
	name: string;
	prompt: string;
	
	$$meta = {
		source: "resident_assessment_parameter",
		columns: {
			high: { type: "text", name: "high" },
			id: { type: "uuid", name: "id" },
			low: { type: "text", name: "low" },
			name: { type: "text", name: "name" },
			prompt: { type: "text", name: "prompt" }
		},
		get set(): DbSet<ResidentAssessmentParameter, ResidentAssessmentParameterQueryProxy> { 
			return new DbSet<ResidentAssessmentParameter, ResidentAssessmentParameterQueryProxy>(ResidentAssessmentParameter, null);
		}
	};
	
	constructor() {
		super();
		
		this.assessments = new PrimaryReference<ResidentAssessment, ResidentAssessmentQueryProxy>(this, "parameterId", ResidentAssessment);
	}
}
			
export class ResidentFigureQueryProxy extends QueryProxy {
	get image(): Partial<QueryBuffer> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get outfit(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sourceBiome(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sourceJob(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ResidentFigure extends Entity<ResidentFigureQueryProxy> {
	declare id: string;
	image: Buffer;
	outfit: string;
	sourceBiome: string;
	sourceJob: string;
	
	$$meta = {
		source: "resident_figure",
		columns: {
			id: { type: "uuid", name: "id" },
			image: { type: "bytea", name: "image" },
			outfit: { type: "text", name: "outfit" },
			sourceBiome: { type: "text", name: "source_biome" },
			sourceJob: { type: "text", name: "source_job" }
		},
		get set(): DbSet<ResidentFigure, ResidentFigureQueryProxy> { 
			return new DbSet<ResidentFigure, ResidentFigureQueryProxy>(ResidentFigure, null);
		}
	};
}
			
export class ResidentRelationshipQueryProxy extends QueryProxy {
	get initiator(): Partial<ResidentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get peer(): Partial<ResidentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get bonded(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get conflict(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get connection(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get ended(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get initiatorId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get peerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get purpose(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get summary(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get unbreakable(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ResidentRelationship extends Entity<ResidentRelationshipQueryProxy> {
	get initiator(): Partial<ForeignReference<Resident>> { return this.$initiator; }
	get peer(): Partial<ForeignReference<Resident>> { return this.$peer; }
	bonded: Date;
	conflict: string;
	connection: string;
	ended: Date;
	declare id: string;
	initiatorId: string;
	peerId: string;
	purpose: string;
	summary: string;
	unbreakable: boolean;
	
	$$meta = {
		source: "resident_relationship",
		columns: {
			bonded: { type: "timestamp", name: "bonded" },
			conflict: { type: "text", name: "conflict" },
			connection: { type: "text", name: "connection" },
			ended: { type: "timestamp", name: "ended" },
			id: { type: "uuid", name: "id" },
			initiatorId: { type: "uuid", name: "initiator_id" },
			peerId: { type: "uuid", name: "peer_id" },
			purpose: { type: "text", name: "purpose" },
			summary: { type: "text", name: "summary" },
			unbreakable: { type: "bool", name: "unbreakable" }
		},
		get set(): DbSet<ResidentRelationship, ResidentRelationshipQueryProxy> { 
			return new DbSet<ResidentRelationship, ResidentRelationshipQueryProxy>(ResidentRelationship, null);
		}
	};
	
	constructor() {
		super();
		
		this.$initiator = new ForeignReference<Resident>(this, "initiatorId", Resident);
	this.$peer = new ForeignReference<Resident>(this, "peerId", Resident);
	}
	
	private $initiator: ForeignReference<Resident>;

	set initiator(value: Partial<ForeignReference<Resident>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.initiatorId = value.id as string;
		} else {
			this.initiatorId = null;
		}
	}

	private $peer: ForeignReference<Resident>;

	set peer(value: Partial<ForeignReference<Resident>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.peerId = value.id as string;
		} else {
			this.peerId = null;
		}
	}

	
}
			
export class ResidentialDemandQueryProxy extends QueryProxy {
	get commodity(): Partial<CommodityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activates(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commodityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get likeliness(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ResidentialDemand extends Entity<ResidentialDemandQueryProxy> {
	get commodity(): Partial<ForeignReference<Commodity>> { return this.$commodity; }
	rules: PrimaryReference<ResidentialDemandRule, ResidentialDemandRuleQueryProxy>;
		activates: Date;
	commodityId: string;
	declare id: string;
	likeliness: number;
	
	$$meta = {
		source: "residential_demand",
		columns: {
			activates: { type: "timestamp", name: "activates" },
			commodityId: { type: "uuid", name: "commodity_id" },
			id: { type: "uuid", name: "id" },
			likeliness: { type: "float4", name: "likeliness" }
		},
		get set(): DbSet<ResidentialDemand, ResidentialDemandQueryProxy> { 
			return new DbSet<ResidentialDemand, ResidentialDemandQueryProxy>(ResidentialDemand, null);
		}
	};
	
	constructor() {
		super();
		
		this.$commodity = new ForeignReference<Commodity>(this, "commodityId", Commodity);
	this.rules = new PrimaryReference<ResidentialDemandRule, ResidentialDemandRuleQueryProxy>(this, "demandId", ResidentialDemandRule);
	}
	
	private $commodity: ForeignReference<Commodity>;

	set commodity(value: Partial<ForeignReference<Commodity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.commodityId = value.id as string;
		} else {
			this.commodityId = null;
		}
	}

	
}
			
export class ResidentialDemandRuleQueryProxy extends QueryProxy {
	get demand(): Partial<ResidentialDemandQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameter(): Partial<ResidentAssessmentParameterQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get demandId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get operation(): "add" | "apply" | "subtract" { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterMaximum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterMinimum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get property(): "quality" | "quantity" { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get valueMaximum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get valueMinimum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ResidentialDemandRule extends Entity<ResidentialDemandRuleQueryProxy> {
	get demand(): Partial<ForeignReference<ResidentialDemand>> { return this.$demand; }
	get parameter(): Partial<ForeignReference<ResidentAssessmentParameter>> { return this.$parameter; }
	demandId: string;
	declare id: string;
	operation: ResidentialDemandRuleOperation;
	parameterId: string;
	parameterMaximum: number;
	parameterMinimum: number;
	property: ResidentialDemandRuleProperty;
	valueMaximum: number;
	valueMinimum: number;
	
	$$meta = {
		source: "residential_demand_rule",
		columns: {
			demandId: { type: "uuid", name: "demand_id" },
			id: { type: "uuid", name: "id" },
			operation: { type: "residential_demand_rule_operation", name: "operation" },
			parameterId: { type: "uuid", name: "parameter_id" },
			parameterMaximum: { type: "float4", name: "parameter_maximum" },
			parameterMinimum: { type: "float4", name: "parameter_minimum" },
			property: { type: "residential_demand_rule_property", name: "property" },
			valueMaximum: { type: "float4", name: "value_maximum" },
			valueMinimum: { type: "float4", name: "value_minimum" }
		},
		get set(): DbSet<ResidentialDemandRule, ResidentialDemandRuleQueryProxy> { 
			return new DbSet<ResidentialDemandRule, ResidentialDemandRuleQueryProxy>(ResidentialDemandRule, null);
		}
	};
	
	constructor() {
		super();
		
		this.$demand = new ForeignReference<ResidentialDemand>(this, "demandId", ResidentialDemand);
	this.$parameter = new ForeignReference<ResidentAssessmentParameter>(this, "parameterId", ResidentAssessmentParameter);
	}
	
	private $demand: ForeignReference<ResidentialDemand>;

	set demand(value: Partial<ForeignReference<ResidentialDemand>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.demandId = value.id as string;
		} else {
			this.demandId = null;
		}
	}

	private $parameter: ForeignReference<ResidentAssessmentParameter>;

	set parameter(value: Partial<ForeignReference<ResidentAssessmentParameter>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.parameterId = value.id as string;
		} else {
			this.parameterId = null;
		}
	}

	
}
			
export class SquareQueryProxy extends QueryProxy {
	get activeBoundary(): Partial<SquareBoundaryQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activeFill(): Partial<FilledSquareQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activeBoundaryId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activeFillId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get deactivated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Square extends Entity<SquareQueryProxy> {
	get activeBoundary(): Partial<ForeignReference<SquareBoundary>> { return this.$activeBoundary; }
	get activeFill(): Partial<ForeignReference<FilledSquare>> { return this.$activeFill; }
	boundaries: PrimaryReference<SquareBoundary, SquareBoundaryQueryProxy>;
		fills: PrimaryReference<FilledSquare, FilledSquareQueryProxy>;
		activeBoundaryId: string;
	activeFillId: string;
	deactivated: Date;
	declare id: string;
	name: string;
	tag: string;
	
	$$meta = {
		source: "square",
		columns: {
			activeBoundaryId: { type: "uuid", name: "active_boundary_id" },
			activeFillId: { type: "uuid", name: "active_fill_id" },
			deactivated: { type: "timestamp", name: "deactivated" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			tag: { type: "text", name: "tag" }
		},
		get set(): DbSet<Square, SquareQueryProxy> { 
			return new DbSet<Square, SquareQueryProxy>(Square, null);
		}
	};
	
	constructor() {
		super();
		
		this.$activeBoundary = new ForeignReference<SquareBoundary>(this, "activeBoundaryId", SquareBoundary);
	this.$activeFill = new ForeignReference<FilledSquare>(this, "activeFillId", FilledSquare);
	this.boundaries = new PrimaryReference<SquareBoundary, SquareBoundaryQueryProxy>(this, "squareId", SquareBoundary);
		this.fills = new PrimaryReference<FilledSquare, FilledSquareQueryProxy>(this, "squareId", FilledSquare);
	}
	
	private $activeBoundary: ForeignReference<SquareBoundary>;

	set activeBoundary(value: Partial<ForeignReference<SquareBoundary>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.activeBoundaryId = value.id as string;
		} else {
			this.activeBoundaryId = null;
		}
	}

	private $activeFill: ForeignReference<FilledSquare>;

	set activeFill(value: Partial<ForeignReference<FilledSquare>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.activeFillId = value.id as string;
		} else {
			this.activeFillId = null;
		}
	}

	
}
			
export class SquareBoundaryQueryProxy extends QueryProxy {
	get square(): Partial<SquareQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get changeComment(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get shape(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get squareId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class SquareBoundary extends Entity<SquareBoundaryQueryProxy> {
	get square(): Partial<ForeignReference<Square>> { return this.$square; }
	changeComment: string;
	created: Date;
	declare id: string;
	shape: string;
	squareId: string;
	
	$$meta = {
		source: "square_boundary",
		columns: {
			changeComment: { type: "text", name: "change_comment" },
			created: { type: "timestamp", name: "created" },
			id: { type: "uuid", name: "id" },
			shape: { type: "text", name: "shape" },
			squareId: { type: "uuid", name: "square_id" }
		},
		get set(): DbSet<SquareBoundary, SquareBoundaryQueryProxy> { 
			return new DbSet<SquareBoundary, SquareBoundaryQueryProxy>(SquareBoundary, null);
		}
	};
	
	constructor() {
		super();
		
		this.$square = new ForeignReference<Square>(this, "squareId", Square);
	}
	
	private $square: ForeignReference<Square>;

	set square(value: Partial<ForeignReference<Square>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.squareId = value.id as string;
		} else {
			this.squareId = null;
		}
	}

	
}
			
export class StockSeedQueryProxy extends QueryProxy {
	get commodity(): Partial<CommodityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get owner(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get seedingCycle(): Partial<MarketCycleQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commodityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get indexed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get matchReason(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get ownerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get quality(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get quantity(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get seedingCycleId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sourceName(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sourceQuantity(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sourceReason(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class StockSeed extends Entity<StockSeedQueryProxy> {
	get commodity(): Partial<ForeignReference<Commodity>> { return this.$commodity; }
	get owner(): Partial<ForeignReference<LegalEntity>> { return this.$owner; }
	get seedingCycle(): Partial<ForeignReference<MarketCycle>> { return this.$seedingCycle; }
	commodityId: string;
	declare id: string;
	indexed: Date;
	matchReason: string;
	ownerId: string;
	quality: number;
	quantity: number;
	seedingCycleId: string;
	sourceName: string;
	sourceQuantity: string;
	sourceReason: string;
	
	$$meta = {
		source: "stock_seed",
		columns: {
			commodityId: { type: "uuid", name: "commodity_id" },
			id: { type: "uuid", name: "id" },
			indexed: { type: "timestamp", name: "indexed" },
			matchReason: { type: "text", name: "match_reason" },
			ownerId: { type: "uuid", name: "owner_id" },
			quality: { type: "int4", name: "quality" },
			quantity: { type: "float4", name: "quantity" },
			seedingCycleId: { type: "uuid", name: "seeding_cycle_id" },
			sourceName: { type: "text", name: "source_name" },
			sourceQuantity: { type: "text", name: "source_quantity" },
			sourceReason: { type: "text", name: "source_reason" }
		},
		get set(): DbSet<StockSeed, StockSeedQueryProxy> { 
			return new DbSet<StockSeed, StockSeedQueryProxy>(StockSeed, null);
		}
	};
	
	constructor() {
		super();
		
		this.$commodity = new ForeignReference<Commodity>(this, "commodityId", Commodity);
	this.$owner = new ForeignReference<LegalEntity>(this, "ownerId", LegalEntity);
	this.$seedingCycle = new ForeignReference<MarketCycle>(this, "seedingCycleId", MarketCycle);
	}
	
	private $commodity: ForeignReference<Commodity>;

	set commodity(value: Partial<ForeignReference<Commodity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.commodityId = value.id as string;
		} else {
			this.commodityId = null;
		}
	}

	private $owner: ForeignReference<LegalEntity>;

	set owner(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.ownerId = value.id as string;
		} else {
			this.ownerId = null;
		}
	}

	private $seedingCycle: ForeignReference<MarketCycle>;

	set seedingCycle(value: Partial<ForeignReference<MarketCycle>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.seedingCycleId = value.id as string;
		} else {
			this.seedingCycleId = null;
		}
	}

	
}
			
export class StockSeedRuleQueryProxy extends QueryProxy {
	get commodity(): Partial<CommodityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameter(): Partial<ResidentAssessmentParameterQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commodityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get operation(): "add" | "apply" | "subtract" { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterMaximum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get parameterMinimum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get property(): "quality" | "quantity" { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get valueMaximum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get valueMinimum(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class StockSeedRule extends Entity<StockSeedRuleQueryProxy> {
	get commodity(): Partial<ForeignReference<Commodity>> { return this.$commodity; }
	get parameter(): Partial<ForeignReference<ResidentAssessmentParameter>> { return this.$parameter; }
	commodityId: string;
	declare id: string;
	operation: StockSeedRuleOperation;
	parameterId: string;
	parameterMaximum: number;
	parameterMinimum: number;
	property: StockSeedRuleProperty;
	valueMaximum: number;
	valueMinimum: number;
	
	$$meta = {
		source: "stock_seed_rule",
		columns: {
			commodityId: { type: "uuid", name: "commodity_id" },
			id: { type: "uuid", name: "id" },
			operation: { type: "stock_seed_rule_operation", name: "operation" },
			parameterId: { type: "uuid", name: "parameter_id" },
			parameterMaximum: { type: "float4", name: "parameter_maximum" },
			parameterMinimum: { type: "float4", name: "parameter_minimum" },
			property: { type: "stock_seed_rule_property", name: "property" },
			valueMaximum: { type: "float4", name: "value_maximum" },
			valueMinimum: { type: "float4", name: "value_minimum" }
		},
		get set(): DbSet<StockSeedRule, StockSeedRuleQueryProxy> { 
			return new DbSet<StockSeedRule, StockSeedRuleQueryProxy>(StockSeedRule, null);
		}
	};
	
	constructor() {
		super();
		
		this.$commodity = new ForeignReference<Commodity>(this, "commodityId", Commodity);
	this.$parameter = new ForeignReference<ResidentAssessmentParameter>(this, "parameterId", ResidentAssessmentParameter);
	}
	
	private $commodity: ForeignReference<Commodity>;

	set commodity(value: Partial<ForeignReference<Commodity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.commodityId = value.id as string;
		} else {
			this.commodityId = null;
		}
	}

	private $parameter: ForeignReference<ResidentAssessmentParameter>;

	set parameter(value: Partial<ForeignReference<ResidentAssessmentParameter>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.parameterId = value.id as string;
		} else {
			this.parameterId = null;
		}
	}

	
}
			
export class StreetQueryProxy extends QueryProxy {
	get activeFill(): Partial<FilledStreetQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activeRoute(): Partial<StreetRouteQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activeFillId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activeRouteId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get deactivated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get path(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get shortName(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get size(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get updated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Street extends Entity<StreetQueryProxy> {
	get activeFill(): Partial<ForeignReference<FilledStreet>> { return this.$activeFill; }
	get activeRoute(): Partial<ForeignReference<StreetRoute>> { return this.$activeRoute; }
	bridges: PrimaryReference<Bridge, BridgeQueryProxy>;
		fills: PrimaryReference<FilledStreet, FilledStreetQueryProxy>;
		routes: PrimaryReference<StreetRoute, StreetRouteQueryProxy>;
		activeFillId: string;
	activeRouteId: string;
	deactivated: Date;
	declare id: string;
	name: string;
	path: string;
	shortName: string;
	size: number;
	tag: string;
	updated: Date;
	
	$$meta = {
		source: "street",
		columns: {
			activeFillId: { type: "uuid", name: "active_fill_id" },
			activeRouteId: { type: "uuid", name: "active_route_id" },
			deactivated: { type: "timestamp", name: "deactivated" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			path: { type: "text", name: "path" },
			shortName: { type: "text", name: "short_name" },
			size: { type: "float4", name: "size" },
			tag: { type: "text", name: "tag" },
			updated: { type: "timestamp", name: "updated" }
		},
		get set(): DbSet<Street, StreetQueryProxy> { 
			return new DbSet<Street, StreetQueryProxy>(Street, null);
		}
	};
	
	constructor() {
		super();
		
		this.$activeFill = new ForeignReference<FilledStreet>(this, "activeFillId", FilledStreet);
	this.$activeRoute = new ForeignReference<StreetRoute>(this, "activeRouteId", StreetRoute);
	this.bridges = new PrimaryReference<Bridge, BridgeQueryProxy>(this, "streetId", Bridge);
		this.fills = new PrimaryReference<FilledStreet, FilledStreetQueryProxy>(this, "streetId", FilledStreet);
		this.routes = new PrimaryReference<StreetRoute, StreetRouteQueryProxy>(this, "streetId", StreetRoute);
	}
	
	private $activeFill: ForeignReference<FilledStreet>;

	set activeFill(value: Partial<ForeignReference<FilledStreet>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.activeFillId = value.id as string;
		} else {
			this.activeFillId = null;
		}
	}

	private $activeRoute: ForeignReference<StreetRoute>;

	set activeRoute(value: Partial<ForeignReference<StreetRoute>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.activeRouteId = value.id as string;
		} else {
			this.activeRouteId = null;
		}
	}

	
}
			
export class StreetRouteQueryProxy extends QueryProxy {
	get street(): Partial<StreetQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get changeComment(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get path(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get streetId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class StreetRoute extends Entity<StreetRouteQueryProxy> {
	get street(): Partial<ForeignReference<Street>> { return this.$street; }
	changeComment: string;
	created: Date;
	declare id: string;
	path: string;
	streetId: string;
	
	$$meta = {
		source: "street_route",
		columns: {
			changeComment: { type: "text", name: "change_comment" },
			created: { type: "timestamp", name: "created" },
			id: { type: "uuid", name: "id" },
			path: { type: "text", name: "path" },
			streetId: { type: "uuid", name: "street_id" }
		},
		get set(): DbSet<StreetRoute, StreetRouteQueryProxy> { 
			return new DbSet<StreetRoute, StreetRouteQueryProxy>(StreetRoute, null);
		}
	};
	
	constructor() {
		super();
		
		this.$street = new ForeignReference<Street>(this, "streetId", Street);
	}
	
	private $street: ForeignReference<Street>;

	set street(value: Partial<ForeignReference<Street>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.streetId = value.id as string;
		} else {
			this.streetId = null;
		}
	}

	
}
			
export class TenancyQueryProxy extends QueryProxy {
	get dwelling(): Partial<DwellingQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get inhabitant(): Partial<ResidentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get dwellingId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get end(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get inhabitantId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get start(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Tenancy extends Entity<TenancyQueryProxy> {
	get dwelling(): Partial<ForeignReference<Dwelling>> { return this.$dwelling; }
	get inhabitant(): Partial<ForeignReference<Resident>> { return this.$inhabitant; }
	dwellingId: string;
	end: Date;
	declare id: string;
	inhabitantId: string;
	start: Date;
	
	$$meta = {
		source: "tenancy",
		columns: {
			dwellingId: { type: "uuid", name: "dwelling_id" },
			end: { type: "timestamp", name: "end" },
			id: { type: "uuid", name: "id" },
			inhabitantId: { type: "uuid", name: "inhabitant_id" },
			start: { type: "timestamp", name: "start" }
		},
		get set(): DbSet<Tenancy, TenancyQueryProxy> { 
			return new DbSet<Tenancy, TenancyQueryProxy>(Tenancy, null);
		}
	};
	
	constructor() {
		super();
		
		this.$dwelling = new ForeignReference<Dwelling>(this, "dwellingId", Dwelling);
	this.$inhabitant = new ForeignReference<Resident>(this, "inhabitantId", Resident);
	}
	
	private $dwelling: ForeignReference<Dwelling>;

	set dwelling(value: Partial<ForeignReference<Dwelling>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.dwellingId = value.id as string;
		} else {
			this.dwellingId = null;
		}
	}

	private $inhabitant: ForeignReference<Resident>;

	set inhabitant(value: Partial<ForeignReference<Resident>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.inhabitantId = value.id as string;
		} else {
			this.inhabitantId = null;
		}
	}

	
}
			
export class TokenSponsorQueryProxy extends QueryProxy {
	get key(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get model(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class TokenSponsor extends Entity<TokenSponsorQueryProxy> {
	marketCycles: PrimaryReference<MarketCycle, MarketCycleQueryProxy>;
		uses: PrimaryReference<TokenUse, TokenUseQueryProxy>;
		declare id: string;
	key: string;
	model: string;
	name: string;
	
	$$meta = {
		source: "token_sponsor",
		columns: {
			id: { type: "uuid", name: "id" },
			key: { type: "text", name: "key" },
			model: { type: "text", name: "model" },
			name: { type: "text", name: "name" }
		},
		get set(): DbSet<TokenSponsor, TokenSponsorQueryProxy> { 
			return new DbSet<TokenSponsor, TokenSponsorQueryProxy>(TokenSponsor, null);
		}
	};
	
	constructor() {
		super();
		
		this.marketCycles = new PrimaryReference<MarketCycle, MarketCycleQueryProxy>(this, "sponsorId", MarketCycle);
		this.uses = new PrimaryReference<TokenUse, TokenUseQueryProxy>(this, "sponsorId", TokenUse);
	}
}
			
export class TokenUseQueryProxy extends QueryProxy {
	get sponsor(): Partial<TokenSponsorQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get billed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get input(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get output(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sponsorId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class TokenUse extends Entity<TokenUseQueryProxy> {
	get sponsor(): Partial<ForeignReference<TokenSponsor>> { return this.$sponsor; }
	billed: Date;
	declare id: string;
	input: number;
	output: number;
	sponsorId: string;
	
	$$meta = {
		source: "token_use",
		columns: {
			billed: { type: "timestamp", name: "billed" },
			id: { type: "uuid", name: "id" },
			input: { type: "int4", name: "input" },
			output: { type: "int4", name: "output" },
			sponsorId: { type: "uuid", name: "sponsor_id" }
		},
		get set(): DbSet<TokenUse, TokenUseQueryProxy> { 
			return new DbSet<TokenUse, TokenUseQueryProxy>(TokenUse, null);
		}
	};
	
	constructor() {
		super();
		
		this.$sponsor = new ForeignReference<TokenSponsor>(this, "sponsorId", TokenSponsor);
	}
	
	private $sponsor: ForeignReference<TokenSponsor>;

	set sponsor(value: Partial<ForeignReference<TokenSponsor>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.sponsorId = value.id as string;
		} else {
			this.sponsorId = null;
		}
	}

	
}
			
export class TradeQueryProxy extends QueryProxy {
	get ask(): Partial<TradeBidQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get buyer(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tradeCycle(): Partial<MarketCycleQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get bidId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get booked(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get buyerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get price(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get quantity(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tradeCycleId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Trade extends Entity<TradeQueryProxy> {
	get ask(): Partial<ForeignReference<TradeBid>> { return this.$ask; }
	get buyer(): Partial<ForeignReference<LegalEntity>> { return this.$buyer; }
	bids: PrimaryReference<TradeBid, TradeBidQueryProxy>;
		asks: PrimaryReference<TradeAsk, TradeAskQueryProxy>;
		get tradeCycle(): Partial<ForeignReference<MarketCycle>> { return this.$tradeCycle; }
	bidId: string;
	booked: Date;
	buyerId: string;
	declare id: string;
	price: number;
	quantity: number;
	tag: string;
	tradeCycleId: string;
	
	$$meta = {
		source: "trade",
		columns: {
			bidId: { type: "uuid", name: "bid_id" },
			booked: { type: "timestamp", name: "booked" },
			buyerId: { type: "uuid", name: "buyer_id" },
			id: { type: "uuid", name: "id" },
			price: { type: "float4", name: "price" },
			quantity: { type: "float4", name: "quantity" },
			tag: { type: "text", name: "tag" },
			tradeCycleId: { type: "uuid", name: "trade_cycle_id" }
		},
		get set(): DbSet<Trade, TradeQueryProxy> { 
			return new DbSet<Trade, TradeQueryProxy>(Trade, null);
		}
	};
	
	constructor() {
		super();
		
		this.$ask = new ForeignReference<TradeBid>(this, "bidId", TradeBid);
	this.$buyer = new ForeignReference<LegalEntity>(this, "buyerId", LegalEntity);
	this.bids = new PrimaryReference<TradeBid, TradeBidQueryProxy>(this, "purchaseId", TradeBid);
		this.asks = new PrimaryReference<TradeAsk, TradeAskQueryProxy>(this, "saleId", TradeAsk);
		this.$tradeCycle = new ForeignReference<MarketCycle>(this, "tradeCycleId", MarketCycle);
	}
	
	private $ask: ForeignReference<TradeBid>;

	set ask(value: Partial<ForeignReference<TradeBid>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.bidId = value.id as string;
		} else {
			this.bidId = null;
		}
	}

	private $buyer: ForeignReference<LegalEntity>;

	set buyer(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.buyerId = value.id as string;
		} else {
			this.buyerId = null;
		}
	}

	private $tradeCycle: ForeignReference<MarketCycle>;

	set tradeCycle(value: Partial<ForeignReference<MarketCycle>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.tradeCycleId = value.id as string;
		} else {
			this.tradeCycleId = null;
		}
	}

	
}
			
export class TradeAskQueryProxy extends QueryProxy {
	get asker(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commodity(): Partial<CommodityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sale(): Partial<TradeQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tradeCycle(): Partial<MarketCycleQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get askerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commodityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get expires(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get locationX(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get locationY(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get posted(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get price(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get quantity(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get reason(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get saleId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tradeCycleId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class TradeAsk extends Entity<TradeAskQueryProxy> {
	get asker(): Partial<ForeignReference<LegalEntity>> { return this.$asker; }
	get commodity(): Partial<ForeignReference<Commodity>> { return this.$commodity; }
	get sale(): Partial<ForeignReference<Trade>> { return this.$sale; }
	get tradeCycle(): Partial<ForeignReference<MarketCycle>> { return this.$tradeCycle; }
	askerId: string;
	commodityId: string;
	expires: Date;
	declare id: string;
	locationX: number;
	locationY: number;
	posted: Date;
	price: number;
	quantity: number;
	reason: string;
	saleId: string;
	tradeCycleId: string;
	
	$$meta = {
		source: "trade_ask",
		columns: {
			askerId: { type: "uuid", name: "asker_id" },
			commodityId: { type: "uuid", name: "commodity_id" },
			expires: { type: "timestamp", name: "expires" },
			id: { type: "uuid", name: "id" },
			locationX: { type: "int4", name: "location_x" },
			locationY: { type: "int4", name: "location_y" },
			posted: { type: "timestamp", name: "posted" },
			price: { type: "float4", name: "price" },
			quantity: { type: "float4", name: "quantity" },
			reason: { type: "text", name: "reason" },
			saleId: { type: "uuid", name: "sale_id" },
			tradeCycleId: { type: "uuid", name: "trade_cycle_id" }
		},
		get set(): DbSet<TradeAsk, TradeAskQueryProxy> { 
			return new DbSet<TradeAsk, TradeAskQueryProxy>(TradeAsk, null);
		}
	};
	
	constructor() {
		super();
		
		this.$asker = new ForeignReference<LegalEntity>(this, "askerId", LegalEntity);
	this.$commodity = new ForeignReference<Commodity>(this, "commodityId", Commodity);
	this.$sale = new ForeignReference<Trade>(this, "saleId", Trade);
	this.$tradeCycle = new ForeignReference<MarketCycle>(this, "tradeCycleId", MarketCycle);
	}
	
	private $asker: ForeignReference<LegalEntity>;

	set asker(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.askerId = value.id as string;
		} else {
			this.askerId = null;
		}
	}

	private $commodity: ForeignReference<Commodity>;

	set commodity(value: Partial<ForeignReference<Commodity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.commodityId = value.id as string;
		} else {
			this.commodityId = null;
		}
	}

	private $sale: ForeignReference<Trade>;

	set sale(value: Partial<ForeignReference<Trade>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.saleId = value.id as string;
		} else {
			this.saleId = null;
		}
	}

	private $tradeCycle: ForeignReference<MarketCycle>;

	set tradeCycle(value: Partial<ForeignReference<MarketCycle>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.tradeCycleId = value.id as string;
		} else {
			this.tradeCycleId = null;
		}
	}

	
}
			
export class TradeBidQueryProxy extends QueryProxy {
	get bidder(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commodity(): Partial<CommodityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get purchase(): Partial<TradeQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tradeCycle(): Partial<MarketCycleQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get bidderId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get commodityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get expires(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get locationX(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get locationY(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get posted(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get price(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get purchaseId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get quantity(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get reason(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tradeCycleId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class TradeBid extends Entity<TradeBidQueryProxy> {
	trades: PrimaryReference<Trade, TradeQueryProxy>;
		get bidder(): Partial<ForeignReference<LegalEntity>> { return this.$bidder; }
	get commodity(): Partial<ForeignReference<Commodity>> { return this.$commodity; }
	get purchase(): Partial<ForeignReference<Trade>> { return this.$purchase; }
	get tradeCycle(): Partial<ForeignReference<MarketCycle>> { return this.$tradeCycle; }
	bidderId: string;
	commodityId: string;
	expires: Date;
	declare id: string;
	locationX: number;
	locationY: number;
	posted: Date;
	price: number;
	purchaseId: string;
	quantity: number;
	reason: string;
	tradeCycleId: string;
	
	$$meta = {
		source: "trade_bid",
		columns: {
			bidderId: { type: "uuid", name: "bidder_id" },
			commodityId: { type: "uuid", name: "commodity_id" },
			expires: { type: "timestamp", name: "expires" },
			id: { type: "uuid", name: "id" },
			locationX: { type: "int4", name: "location_x" },
			locationY: { type: "int4", name: "location_y" },
			posted: { type: "timestamp", name: "posted" },
			price: { type: "float4", name: "price" },
			purchaseId: { type: "uuid", name: "purchase_id" },
			quantity: { type: "float4", name: "quantity" },
			reason: { type: "text", name: "reason" },
			tradeCycleId: { type: "uuid", name: "trade_cycle_id" }
		},
		get set(): DbSet<TradeBid, TradeBidQueryProxy> { 
			return new DbSet<TradeBid, TradeBidQueryProxy>(TradeBid, null);
		}
	};
	
	constructor() {
		super();
		
		this.trades = new PrimaryReference<Trade, TradeQueryProxy>(this, "bidId", Trade);
		this.$bidder = new ForeignReference<LegalEntity>(this, "bidderId", LegalEntity);
	this.$commodity = new ForeignReference<Commodity>(this, "commodityId", Commodity);
	this.$purchase = new ForeignReference<Trade>(this, "purchaseId", Trade);
	this.$tradeCycle = new ForeignReference<MarketCycle>(this, "tradeCycleId", MarketCycle);
	}
	
	private $bidder: ForeignReference<LegalEntity>;

	set bidder(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.bidderId = value.id as string;
		} else {
			this.bidderId = null;
		}
	}

	private $commodity: ForeignReference<Commodity>;

	set commodity(value: Partial<ForeignReference<Commodity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.commodityId = value.id as string;
		} else {
			this.commodityId = null;
		}
	}

	private $purchase: ForeignReference<Trade>;

	set purchase(value: Partial<ForeignReference<Trade>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.purchaseId = value.id as string;
		} else {
			this.purchaseId = null;
		}
	}

	private $tradeCycle: ForeignReference<MarketCycle>;

	set tradeCycle(value: Partial<ForeignReference<MarketCycle>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.tradeCycleId = value.id as string;
		} else {
			this.tradeCycleId = null;
		}
	}

	
}
			
export class TrainRouteQueryProxy extends QueryProxy {
	get activePath(): Partial<TrainRoutePathQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get class(): Partial<TrainRouteClassQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get operator(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activePathId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get classId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get closed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get code(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get color(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get looping(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get opened(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get operatorId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get path(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get textColor(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class TrainRoute extends Entity<TrainRouteQueryProxy> {
	get activePath(): Partial<ForeignReference<TrainRoutePath>> { return this.$activePath; }
	get class(): Partial<ForeignReference<TrainRouteClass>> { return this.$class; }
	get operator(): Partial<ForeignReference<LegalEntity>> { return this.$operator; }
	stops: PrimaryReference<TrainStop, TrainStopQueryProxy>;
		paths: PrimaryReference<TrainRoutePath, TrainRoutePathQueryProxy>;
		activePathId: string;
	classId: string;
	closed: Date;
	code: string;
	color: string;
	description: string;
	declare id: string;
	looping: boolean;
	name: string;
	opened: Date;
	operatorId: string;
	path: string;
	textColor: string;
	
	$$meta = {
		source: "train_route",
		columns: {
			activePathId: { type: "uuid", name: "active_path_id" },
			classId: { type: "uuid", name: "class_id" },
			closed: { type: "timestamp", name: "closed" },
			code: { type: "text", name: "code" },
			color: { type: "text", name: "color" },
			description: { type: "text", name: "description" },
			id: { type: "uuid", name: "id" },
			looping: { type: "bool", name: "looping" },
			name: { type: "text", name: "name" },
			opened: { type: "timestamp", name: "opened" },
			operatorId: { type: "uuid", name: "operator_id" },
			path: { type: "text", name: "path" },
			textColor: { type: "text", name: "text_color" }
		},
		get set(): DbSet<TrainRoute, TrainRouteQueryProxy> { 
			return new DbSet<TrainRoute, TrainRouteQueryProxy>(TrainRoute, null);
		}
	};
	
	constructor() {
		super();
		
		this.$activePath = new ForeignReference<TrainRoutePath>(this, "activePathId", TrainRoutePath);
	this.$class = new ForeignReference<TrainRouteClass>(this, "classId", TrainRouteClass);
	this.$operator = new ForeignReference<LegalEntity>(this, "operatorId", LegalEntity);
	this.stops = new PrimaryReference<TrainStop, TrainStopQueryProxy>(this, "routeId", TrainStop);
		this.paths = new PrimaryReference<TrainRoutePath, TrainRoutePathQueryProxy>(this, "trainRouteId", TrainRoutePath);
	}
	
	private $activePath: ForeignReference<TrainRoutePath>;

	set activePath(value: Partial<ForeignReference<TrainRoutePath>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.activePathId = value.id as string;
		} else {
			this.activePathId = null;
		}
	}

	private $class: ForeignReference<TrainRouteClass>;

	set class(value: Partial<ForeignReference<TrainRouteClass>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.classId = value.id as string;
		} else {
			this.classId = null;
		}
	}

	private $operator: ForeignReference<LegalEntity>;

	set operator(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.operatorId = value.id as string;
		} else {
			this.operatorId = null;
		}
	}

	
}
			
export class TrainRouteClassQueryProxy extends QueryProxy {
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get stopDwellTimeSeconds(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get trainSpeedUnitsPerSecond(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class TrainRouteClass extends Entity<TrainRouteClassQueryProxy> {
	routes: PrimaryReference<TrainRoute, TrainRouteQueryProxy>;
		declare id: string;
	name: string;
	stopDwellTimeSeconds: number;
	trainSpeedUnitsPerSecond: number;
	
	$$meta = {
		source: "train_route_class",
		columns: {
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			stopDwellTimeSeconds: { type: "float4", name: "stop_dwell_time_seconds" },
			trainSpeedUnitsPerSecond: { type: "float4", name: "train_speed_units_per_second" }
		},
		get set(): DbSet<TrainRouteClass, TrainRouteClassQueryProxy> { 
			return new DbSet<TrainRouteClass, TrainRouteClassQueryProxy>(TrainRouteClass, null);
		}
	};
	
	constructor() {
		super();
		
		this.routes = new PrimaryReference<TrainRoute, TrainRouteQueryProxy>(this, "classId", TrainRoute);
	}
}
			
export class TrainRoutePathQueryProxy extends QueryProxy {
	get trainRoute(): Partial<TrainRouteQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get path(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get trainRouteId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class TrainRoutePath extends Entity<TrainRoutePathQueryProxy> {
	get trainRoute(): Partial<ForeignReference<TrainRoute>> { return this.$trainRoute; }
	created: Date;
	declare id: string;
	path: string;
	trainRouteId: string;
	
	$$meta = {
		source: "train_route_path",
		columns: {
			created: { type: "timestamp", name: "created" },
			id: { type: "uuid", name: "id" },
			path: { type: "text", name: "path" },
			trainRouteId: { type: "uuid", name: "train_route_id" }
		},
		get set(): DbSet<TrainRoutePath, TrainRoutePathQueryProxy> { 
			return new DbSet<TrainRoutePath, TrainRoutePathQueryProxy>(TrainRoutePath, null);
		}
	};
	
	constructor() {
		super();
		
		this.$trainRoute = new ForeignReference<TrainRoute>(this, "trainRouteId", TrainRoute);
	}
	
	private $trainRoute: ForeignReference<TrainRoute>;

	set trainRoute(value: Partial<ForeignReference<TrainRoute>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.trainRouteId = value.id as string;
		} else {
			this.trainRouteId = null;
		}
	}

	
}
			
export class TrainStationQueryProxy extends QueryProxy {
	get property(): Partial<PropertyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get position(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get propertyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class TrainStation extends Entity<TrainStationQueryProxy> {
	get property(): Partial<ForeignReference<Property>> { return this.$property; }
	exits: PrimaryReference<TrainStationExit, TrainStationExitQueryProxy>;
		stops: PrimaryReference<TrainStop, TrainStopQueryProxy>;
		declare id: string;
	name: string;
	position: string;
	propertyId: string;
	
	$$meta = {
		source: "train_station",
		columns: {
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			position: { type: "text", name: "position" },
			propertyId: { type: "uuid", name: "property_id" }
		},
		get set(): DbSet<TrainStation, TrainStationQueryProxy> { 
			return new DbSet<TrainStation, TrainStationQueryProxy>(TrainStation, null);
		}
	};
	
	constructor() {
		super();
		
		this.$property = new ForeignReference<Property>(this, "propertyId", Property);
	this.exits = new PrimaryReference<TrainStationExit, TrainStationExitQueryProxy>(this, "stationId", TrainStationExit);
		this.stops = new PrimaryReference<TrainStop, TrainStopQueryProxy>(this, "stationId", TrainStop);
	}
	
	private $property: ForeignReference<Property>;

	set property(value: Partial<ForeignReference<Property>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.propertyId = value.id as string;
		} else {
			this.propertyId = null;
		}
	}

	
}
			
export class TrainStationExitQueryProxy extends QueryProxy {
	get station(): Partial<TrainStationQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get inbound(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get position(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get stationId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class TrainStationExit extends Entity<TrainStationExitQueryProxy> {
	get station(): Partial<ForeignReference<TrainStation>> { return this.$station; }
	declare id: string;
	inbound: boolean;
	position: string;
	stationId: string;
	
	$$meta = {
		source: "train_station_exit",
		columns: {
			id: { type: "uuid", name: "id" },
			inbound: { type: "bool", name: "inbound" },
			position: { type: "text", name: "position" },
			stationId: { type: "uuid", name: "station_id" }
		},
		get set(): DbSet<TrainStationExit, TrainStationExitQueryProxy> { 
			return new DbSet<TrainStationExit, TrainStationExitQueryProxy>(TrainStationExit, null);
		}
	};
	
	constructor() {
		super();
		
		this.$station = new ForeignReference<TrainStation>(this, "stationId", TrainStation);
	}
	
	private $station: ForeignReference<TrainStation>;

	set station(value: Partial<ForeignReference<TrainStation>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.stationId = value.id as string;
		} else {
			this.stationId = null;
		}
	}

	
}
			
export class TrainStopQueryProxy extends QueryProxy {
	get route(): Partial<TrainRouteQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get station(): Partial<TrainStationQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get closed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get downPlatform(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get opened(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get routeId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get stationId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get trackPosition(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get upPlatform(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class TrainStop extends Entity<TrainStopQueryProxy> {
	get route(): Partial<ForeignReference<TrainRoute>> { return this.$route; }
	get station(): Partial<ForeignReference<TrainStation>> { return this.$station; }
	closed: Date;
	downPlatform: string;
	declare id: string;
	name: string;
	opened: Date;
	routeId: string;
	stationId: string;
	trackPosition: string;
	upPlatform: string;
	
	$$meta = {
		source: "train_stop",
		columns: {
			closed: { type: "timestamp", name: "closed" },
			downPlatform: { type: "text", name: "down_platform" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			opened: { type: "timestamp", name: "opened" },
			routeId: { type: "uuid", name: "route_id" },
			stationId: { type: "uuid", name: "station_id" },
			trackPosition: { type: "text", name: "track_position" },
			upPlatform: { type: "text", name: "up_platform" }
		},
		get set(): DbSet<TrainStop, TrainStopQueryProxy> { 
			return new DbSet<TrainStop, TrainStopQueryProxy>(TrainStop, null);
		}
	};
	
	constructor() {
		super();
		
		this.$route = new ForeignReference<TrainRoute>(this, "routeId", TrainRoute);
	this.$station = new ForeignReference<TrainStation>(this, "stationId", TrainStation);
	}
	
	private $route: ForeignReference<TrainRoute>;

	set route(value: Partial<ForeignReference<TrainRoute>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.routeId = value.id as string;
		} else {
			this.routeId = null;
		}
	}

	private $station: ForeignReference<TrainStation>;

	set station(value: Partial<ForeignReference<TrainStation>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.stationId = value.id as string;
		} else {
			this.stationId = null;
		}
	}

	
}
			
export class ValuationQueryProxy extends QueryProxy {
	get issuer(): Partial<LegalEntityQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get description(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get estimated(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get issuerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get item(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get price(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Valuation extends Entity<ValuationQueryProxy> {
	get issuer(): Partial<ForeignReference<LegalEntity>> { return this.$issuer; }
	description: string;
	estimated: Date;
	declare id: string;
	issuerId: string;
	item: string;
	price: number;
	
	$$meta = {
		source: "valuation",
		columns: {
			description: { type: "text", name: "description" },
			estimated: { type: "timestamp", name: "estimated" },
			id: { type: "uuid", name: "id" },
			issuerId: { type: "uuid", name: "issuer_id" },
			item: { type: "text", name: "item" },
			price: { type: "float4", name: "price" }
		},
		get set(): DbSet<Valuation, ValuationQueryProxy> { 
			return new DbSet<Valuation, ValuationQueryProxy>(Valuation, null);
		}
	};
	
	constructor() {
		super();
		
		this.$issuer = new ForeignReference<LegalEntity>(this, "issuerId", LegalEntity);
	}
	
	private $issuer: ForeignReference<LegalEntity>;

	set issuer(value: Partial<ForeignReference<LegalEntity>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.issuerId = value.id as string;
		} else {
			this.issuerId = null;
		}
	}

	
}
			
export class VoteQueryProxy extends QueryProxy {
	get bill(): Partial<BillQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get resident(): Partial<ResidentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get billId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get pro(): Partial<QueryBoolean> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get reason(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get residentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get submitted(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class Vote extends Entity<VoteQueryProxy> {
	get bill(): Partial<ForeignReference<Bill>> { return this.$bill; }
	get resident(): Partial<ForeignReference<Resident>> { return this.$resident; }
	billId: string;
	declare id: string;
	pro: boolean;
	reason: string;
	residentId: string;
	submitted: Date;
	
	$$meta = {
		source: "vote",
		columns: {
			billId: { type: "uuid", name: "bill_id" },
			id: { type: "uuid", name: "id" },
			pro: { type: "bool", name: "pro" },
			reason: { type: "text", name: "reason" },
			residentId: { type: "uuid", name: "resident_id" },
			submitted: { type: "timestamp", name: "submitted" }
		},
		get set(): DbSet<Vote, VoteQueryProxy> { 
			return new DbSet<Vote, VoteQueryProxy>(Vote, null);
		}
	};
	
	constructor() {
		super();
		
		this.$bill = new ForeignReference<Bill>(this, "billId", Bill);
	this.$resident = new ForeignReference<Resident>(this, "residentId", Resident);
	}
	
	private $bill: ForeignReference<Bill>;

	set bill(value: Partial<ForeignReference<Bill>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.billId = value.id as string;
		} else {
			this.billId = null;
		}
	}

	private $resident: ForeignReference<Resident>;

	set resident(value: Partial<ForeignReference<Resident>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.residentId = value.id as string;
		} else {
			this.residentId = null;
		}
	}

	
}
			
export class WaterBodyQueryProxy extends QueryProxy {
	get activeFill(): Partial<FilledWaterBodyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get activeFillId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class WaterBody extends Entity<WaterBodyQueryProxy> {
	get activeFill(): Partial<ForeignReference<FilledWaterBody>> { return this.$activeFill; }
	areas: PrimaryReference<WaterBodyArea, WaterBodyAreaQueryProxy>;
		fills: PrimaryReference<FilledWaterBody, FilledWaterBodyQueryProxy>;
		activeFillId: string;
	declare id: string;
	name: string;
	tag: string;
	
	$$meta = {
		source: "water_body",
		columns: {
			activeFillId: { type: "uuid", name: "active_fill_id" },
			id: { type: "uuid", name: "id" },
			name: { type: "text", name: "name" },
			tag: { type: "text", name: "tag" }
		},
		get set(): DbSet<WaterBody, WaterBodyQueryProxy> { 
			return new DbSet<WaterBody, WaterBodyQueryProxy>(WaterBody, null);
		}
	};
	
	constructor() {
		super();
		
		this.$activeFill = new ForeignReference<FilledWaterBody>(this, "activeFillId", FilledWaterBody);
	this.areas = new PrimaryReference<WaterBodyArea, WaterBodyAreaQueryProxy>(this, "waterBodyId", WaterBodyArea);
		this.fills = new PrimaryReference<FilledWaterBody, FilledWaterBodyQueryProxy>(this, "waterBodyId", FilledWaterBody);
	}
	
	private $activeFill: ForeignReference<FilledWaterBody>;

	set activeFill(value: Partial<ForeignReference<FilledWaterBody>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.activeFillId = value.id as string;
		} else {
			this.activeFillId = null;
		}
	}

	
}
			
export class WaterBodyAreaQueryProxy extends QueryProxy {
	get waterBody(): Partial<WaterBodyQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get archived(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get created(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get shape(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get waterBodyId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class WaterBodyArea extends Entity<WaterBodyAreaQueryProxy> {
	get waterBody(): Partial<ForeignReference<WaterBody>> { return this.$waterBody; }
	archived: Date;
	created: Date;
	declare id: string;
	shape: string;
	waterBodyId: string;
	
	$$meta = {
		source: "water_body_area",
		columns: {
			archived: { type: "timestamp", name: "archived" },
			created: { type: "timestamp", name: "created" },
			id: { type: "uuid", name: "id" },
			shape: { type: "text", name: "shape" },
			waterBodyId: { type: "uuid", name: "water_body_id" }
		},
		get set(): DbSet<WaterBodyArea, WaterBodyAreaQueryProxy> { 
			return new DbSet<WaterBodyArea, WaterBodyAreaQueryProxy>(WaterBodyArea, null);
		}
	};
	
	constructor() {
		super();
		
		this.$waterBody = new ForeignReference<WaterBody>(this, "waterBodyId", WaterBody);
	}
	
	private $waterBody: ForeignReference<WaterBody>;

	set waterBody(value: Partial<ForeignReference<WaterBody>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.waterBodyId = value.id as string;
		} else {
			this.waterBodyId = null;
		}
	}

	
}
			
export class WorkContractQueryProxy extends QueryProxy {
	get offer(): Partial<WorkOfferQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get worker(): Partial<ResidentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get canceled(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get dailySalary(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get match(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get offerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get signed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get workerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class WorkContract extends Entity<WorkContractQueryProxy> {
	get offer(): Partial<ForeignReference<WorkOffer>> { return this.$offer; }
	get worker(): Partial<ForeignReference<Resident>> { return this.$worker; }
	canceled: Date;
	dailySalary: number;
	declare id: string;
	match: string;
	offerId: string;
	signed: Date;
	workerId: string;
	
	$$meta = {
		source: "work_contract",
		columns: {
			canceled: { type: "timestamp", name: "canceled" },
			dailySalary: { type: "float4", name: "daily_salary" },
			id: { type: "uuid", name: "id" },
			match: { type: "text", name: "match" },
			offerId: { type: "uuid", name: "offer_id" },
			signed: { type: "timestamp", name: "signed" },
			workerId: { type: "uuid", name: "worker_id" }
		},
		get set(): DbSet<WorkContract, WorkContractQueryProxy> { 
			return new DbSet<WorkContract, WorkContractQueryProxy>(WorkContract, null);
		}
	};
	
	constructor() {
		super();
		
		this.$offer = new ForeignReference<WorkOffer>(this, "offerId", WorkOffer);
	this.$worker = new ForeignReference<Resident>(this, "workerId", Resident);
	}
	
	private $offer: ForeignReference<WorkOffer>;

	set offer(value: Partial<ForeignReference<WorkOffer>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.offerId = value.id as string;
		} else {
			this.offerId = null;
		}
	}

	private $worker: ForeignReference<Resident>;

	set worker(value: Partial<ForeignReference<Resident>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.workerId = value.id as string;
		} else {
			this.workerId = null;
		}
	}

	
}
			
export class WorkJobQueryProxy extends QueryProxy {
	get production(): Partial<ProductionQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get worker(): Partial<ResidentQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get ended(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get productionId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get skill(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get started(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get workDays(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get workerId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class WorkJob extends Entity<WorkJobQueryProxy> {
	get production(): Partial<ForeignReference<Production>> { return this.$production; }
	get worker(): Partial<ForeignReference<Resident>> { return this.$worker; }
	ended: Date;
	declare id: string;
	productionId: string;
	skill: string;
	started: Date;
	workDays: number;
	workerId: string;
	
	$$meta = {
		source: "work_job",
		columns: {
			ended: { type: "timestamp", name: "ended" },
			id: { type: "uuid", name: "id" },
			productionId: { type: "uuid", name: "production_id" },
			skill: { type: "text", name: "skill" },
			started: { type: "timestamp", name: "started" },
			workDays: { type: "float4", name: "work_days" },
			workerId: { type: "uuid", name: "worker_id" }
		},
		get set(): DbSet<WorkJob, WorkJobQueryProxy> { 
			return new DbSet<WorkJob, WorkJobQueryProxy>(WorkJob, null);
		}
	};
	
	constructor() {
		super();
		
		this.$production = new ForeignReference<Production>(this, "productionId", Production);
	this.$worker = new ForeignReference<Resident>(this, "workerId", Resident);
	}
	
	private $production: ForeignReference<Production>;

	set production(value: Partial<ForeignReference<Production>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.productionId = value.id as string;
		} else {
			this.productionId = null;
		}
	}

	private $worker: ForeignReference<Resident>;

	set worker(value: Partial<ForeignReference<Resident>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.workerId = value.id as string;
		} else {
			this.workerId = null;
		}
	}

	
}
			
export class WorkOfferQueryProxy extends QueryProxy {
	get office(): Partial<OfficeQueryProxy> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get closed(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get count(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get dailySalary(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get offered(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get officeId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get task(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get title(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class WorkOffer extends Entity<WorkOfferQueryProxy> {
	workContracts: PrimaryReference<WorkContract, WorkContractQueryProxy>;
		get office(): Partial<ForeignReference<Office>> { return this.$office; }
	closed: Date;
	count: number;
	dailySalary: number;
	declare id: string;
	offered: Date;
	officeId: string;
	task: string;
	title: string;
	
	$$meta = {
		source: "work_offer",
		columns: {
			closed: { type: "timestamp", name: "closed" },
			count: { type: "int4", name: "count" },
			dailySalary: { type: "float4", name: "daily_salary" },
			id: { type: "uuid", name: "id" },
			offered: { type: "timestamp", name: "offered" },
			officeId: { type: "uuid", name: "office_id" },
			task: { type: "text", name: "task" },
			title: { type: "text", name: "title" }
		},
		get set(): DbSet<WorkOffer, WorkOfferQueryProxy> { 
			return new DbSet<WorkOffer, WorkOfferQueryProxy>(WorkOffer, null);
		}
	};
	
	constructor() {
		super();
		
		this.workContracts = new PrimaryReference<WorkContract, WorkContractQueryProxy>(this, "offerId", WorkContract);
		this.$office = new ForeignReference<Office>(this, "officeId", Office);
	}
	
	private $office: ForeignReference<Office>;

	set office(value: Partial<ForeignReference<Office>>) {
		if (value) {
			if (!value.id) { throw new Error("Invalid null id. Save the referenced model prior to creating a reference to it."); }

			this.officeId = value.id as string;
		} else {
			this.officeId = null;
		}
	}

	
}
			
class ResidentEventViewProxy extends QueryProxy {
	get timestamp(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get primaryResidentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get secondaryResidentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get action(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get detail(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ResidentEventView extends View<ResidentEventViewProxy> {
	$$meta = {
		source: "resident_event",
		get set(): ViewSet<ResidentEventView, ResidentEventViewProxy> { 
			return new ViewSet<ResidentEventView, ResidentEventViewProxy>(ResidentEventView, null);
		},

		columns: {
			id: { type: "uuid", name: "id" },
			timestamp: { type: "timestamp", name: "timestamp" },
			primaryResidentId: { type: "uuid", name: "primary_resident_id" },
			secondaryResidentId: { type: "uuid", name: "secondary_resident_id" },
			action: { type: "text", name: "action" },
			detail: { type: "text", name: "detail" }
		}
	};

	id: string;
	timestamp: Date;
	primaryResidentId: string;
	secondaryResidentId: string;
	action: string;
	detail: string;
}
			
class ResidentAssessmentMatchViewProxy extends QueryProxy {
	get sourceResidentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get targetResidentId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sharedParameters(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get distance(): Partial<undefined> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get targetResidentFamilyName(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get targetResidentTag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get targetResidentGivenName(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sourceResidentTag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sourceResidentGivenName(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get sourceResidentFamilyName(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ResidentAssessmentMatchView extends View<ResidentAssessmentMatchViewProxy> {
	$$meta = {
		source: "resident_assessment_match",
		get set(): ViewSet<ResidentAssessmentMatchView, ResidentAssessmentMatchViewProxy> { 
			return new ViewSet<ResidentAssessmentMatchView, ResidentAssessmentMatchViewProxy>(ResidentAssessmentMatchView, null);
		},

		columns: {
			sourceResidentId: { type: "uuid", name: "source_resident_id" },
			targetResidentId: { type: "uuid", name: "target_resident_id" },
			sharedParameters: { type: "int4", name: "shared_parameters" },
			distance: { type: "float8", name: "distance" },
			targetResidentFamilyName: { type: "text", name: "target_resident_family_name" },
			targetResidentTag: { type: "text", name: "target_resident_tag" },
			targetResidentGivenName: { type: "text", name: "target_resident_given_name" },
			sourceResidentTag: { type: "text", name: "source_resident_tag" },
			sourceResidentGivenName: { type: "text", name: "source_resident_given_name" },
			sourceResidentFamilyName: { type: "text", name: "source_resident_family_name" }
		}
	};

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
			
class ResidentAssessmentParameterDistributionViewProxy extends QueryProxy {
	get assessmentCount(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get prompt(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get high(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get ranges(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get low(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class ResidentAssessmentParameterDistributionView extends View<ResidentAssessmentParameterDistributionViewProxy> {
	$$meta = {
		source: "resident_assessment_parameter_distribution",
		get set(): ViewSet<ResidentAssessmentParameterDistributionView, ResidentAssessmentParameterDistributionViewProxy> { 
			return new ViewSet<ResidentAssessmentParameterDistributionView, ResidentAssessmentParameterDistributionViewProxy>(ResidentAssessmentParameterDistributionView, null);
		},

		columns: {
			assessmentCount: { type: "int4", name: "assessment_count" },
			id: { type: "uuid", name: "id" },
			prompt: { type: "text", name: "prompt" },
			high: { type: "text", name: "high" },
			ranges: { type: "text", name: "ranges" },
			low: { type: "text", name: "low" },
			name: { type: "text", name: "name" }
		}
	};

	assessmentCount: number;
	id: string;
	prompt: string;
	high: string;
	ranges: string;
	low: string;
	name: string;
}
			
class BlockTouchesViewProxy extends QueryProxy {
	get x(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get y(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get touches(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class BlockTouchesView extends View<BlockTouchesViewProxy> {
	$$meta = {
		source: "block_touches",
		get set(): ViewSet<BlockTouchesView, BlockTouchesViewProxy> { 
			return new ViewSet<BlockTouchesView, BlockTouchesViewProxy>(BlockTouchesView, null);
		},

		columns: {
			x: { type: "int4", name: "x" },
			y: { type: "int4", name: "y" },
			touches: { type: "int4", name: "touches" }
		}
	};

	x: number;
	y: number;
	touches: number;
}
			
class PlayerPositionViewProxy extends QueryProxy {
	get x(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get y(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get time(): Partial<QueryTimeStamp> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get username(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class PlayerPositionView extends View<PlayerPositionViewProxy> {
	$$meta = {
		source: "player_position",
		get set(): ViewSet<PlayerPositionView, PlayerPositionViewProxy> { 
			return new ViewSet<PlayerPositionView, PlayerPositionViewProxy>(PlayerPositionView, null);
		},

		columns: {
			id: { type: "uuid", name: "id" },
			x: { type: "float4", name: "x" },
			y: { type: "float4", name: "y" },
			time: { type: "timestamp", name: "time" },
			username: { type: "text", name: "username" }
		}
	};

	id: string;
	x: number;
	y: number;
	time: Date;
	username: string;
}
			
class CommoditySymbolTickerViewProxy extends QueryProxy {
	get commodityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get price(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get symbol(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get direction(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CommoditySymbolTickerView extends View<CommoditySymbolTickerViewProxy> {
	$$meta = {
		source: "commodity_symbol_ticker",
		get set(): ViewSet<CommoditySymbolTickerView, CommoditySymbolTickerViewProxy> { 
			return new ViewSet<CommoditySymbolTickerView, CommoditySymbolTickerViewProxy>(CommoditySymbolTickerView, null);
		},

		columns: {
			commodityId: { type: "uuid", name: "commodity_id" },
			price: { type: "float4", name: "price" },
			symbol: { type: "text", name: "symbol" },
			direction: { type: "text", name: "direction" }
		}
	};

	commodityId: string;
	price: number;
	symbol: string;
	direction: string;
}
			
class CommoditySheetViewProxy extends QueryProxy {
	get commodityId(): Partial<QueryUUID> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get price(): Partial<QueryNumber> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get change(): Partial<undefined> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get tag(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get name(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
	get unit(): Partial<QueryString> { throw new Error("Invalid use of QueryModels. QueryModels cannot be used during runtime"); }
}

export class CommoditySheetView extends View<CommoditySheetViewProxy> {
	$$meta = {
		source: "commodity_sheet",
		get set(): ViewSet<CommoditySheetView, CommoditySheetViewProxy> { 
			return new ViewSet<CommoditySheetView, CommoditySheetViewProxy>(CommoditySheetView, null);
		},

		columns: {
			commodityId: { type: "uuid", name: "commodity_id" },
			price: { type: "float4", name: "price" },
			change: { type: "float8", name: "change" },
			tag: { type: "text", name: "tag" },
			name: { type: "text", name: "name" },
			unit: { type: "text", name: "unit" }
		}
	};

	commodityId: string;
	price: number;
	change: number;
	tag: string;
	name: string;
	unit: string;
}
			

export class DbContext {
	article: DbSet<Article, ArticleQueryProxy>;
	articleDraftAnswer: DbSet<ArticleDraftAnswer, ArticleDraftAnswerQueryProxy>;
	articleDraftQuestion: DbSet<ArticleDraftQuestion, ArticleDraftQuestionQueryProxy>;
	articleImage: DbSet<ArticleImage, ArticleImageQueryProxy>;
	articleOpinion: DbSet<ArticleOpinion, ArticleOpinionQueryProxy>;
	articleReference: DbSet<ArticleReference, ArticleReferenceQueryProxy>;
	bill: DbSet<Bill, BillQueryProxy>;
	billHonestium: DbSet<BillHonestium, BillHonestiumQueryProxy>;
	borough: DbSet<Borough, BoroughQueryProxy>;
	boroughAssessment: DbSet<BoroughAssessment, BoroughAssessmentQueryProxy>;
	boroughAssessmentParameter: DbSet<BoroughAssessmentParameter, BoroughAssessmentParameterQueryProxy>;
	boroughBoundary: DbSet<BoroughBoundary, BoroughBoundaryQueryProxy>;
	boroughDemand: DbSet<BoroughDemand, BoroughDemandQueryProxy>;
	boroughDemandRule: DbSet<BoroughDemandRule, BoroughDemandRuleQueryProxy>;
	bridge: DbSet<Bridge, BridgeQueryProxy>;
	building: DbSet<Building, BuildingQueryProxy>;
	cargoRoute: DbSet<CargoRoute, CargoRouteQueryProxy>;
	cargoRouteCapacity: DbSet<CargoRouteCapacity, CargoRouteCapacityQueryProxy>;
	chat: DbSet<Chat, ChatQueryProxy>;
	chatInteraction: DbSet<ChatInteraction, ChatInteractionQueryProxy>;
	city: DbSet<City, CityQueryProxy>;
	commercialDemand: DbSet<CommercialDemand, CommercialDemandQueryProxy>;
	commercialDemandRule: DbSet<CommercialDemandRule, CommercialDemandRuleQueryProxy>;
	commodity: DbSet<Commodity, CommodityQueryProxy>;
	commodityCategory: DbSet<CommodityCategory, CommodityCategoryQueryProxy>;
	commodityIcon: DbSet<CommodityIcon, CommodityIconQueryProxy>;
	commodityRating: DbSet<CommodityRating, CommodityRatingQueryProxy>;
	commodityTradingUnit: DbSet<CommodityTradingUnit, CommodityTradingUnitQueryProxy>;
	commodityTransport: DbSet<CommodityTransport, CommodityTransportQueryProxy>;
	company: DbSet<Company, CompanyQueryProxy>;
	companyAssessment: DbSet<CompanyAssessment, CompanyAssessmentQueryProxy>;
	companyAssessmentParameter: DbSet<CompanyAssessmentParameter, CompanyAssessmentParameterQueryProxy>;
	courtCase: DbSet<CourtCase, CourtCaseQueryProxy>;
	courtCaseClaim: DbSet<CourtCaseClaim, CourtCaseClaimQueryProxy>;
	courtCaseDefense: DbSet<CourtCaseDefense, CourtCaseDefenseQueryProxy>;
	courtCaseReferenceDefinition: DbSet<CourtCaseReferenceDefinition, CourtCaseReferenceDefinitionQueryProxy>;
	courtCaseReferenceLaw: DbSet<CourtCaseReferenceLaw, CourtCaseReferenceLawQueryProxy>;
	district: DbSet<District, DistrictQueryProxy>;
	dwelling: DbSet<Dwelling, DwellingQueryProxy>;
	epoch: DbSet<Epoch, EpochQueryProxy>;
	filledSquare: DbSet<FilledSquare, FilledSquareQueryProxy>;
	filledSquarePlot: DbSet<FilledSquarePlot, FilledSquarePlotQueryProxy>;
	filledStreet: DbSet<FilledStreet, FilledStreetQueryProxy>;
	filledStreetPlot: DbSet<FilledStreetPlot, FilledStreetPlotQueryProxy>;
	filledWaterBody: DbSet<FilledWaterBody, FilledWaterBodyQueryProxy>;
	filledWaterBodyPlot: DbSet<FilledWaterBodyPlot, FilledWaterBodyPlotQueryProxy>;
	historicListingGrade: DbSet<HistoricListingGrade, HistoricListingGradeQueryProxy>;
	historicListingModifier: DbSet<HistoricListingModifier, HistoricListingModifierQueryProxy>;
	impression: DbSet<Impression, ImpressionQueryProxy>;
	itemContext: DbSet<ItemContext, ItemContextQueryProxy>;
	itemContextFragment: DbSet<ItemContextFragment, ItemContextFragmentQueryProxy>;
	itemContextLink: DbSet<ItemContextLink, ItemContextLinkQueryProxy>;
	juror: DbSet<Juror, JurorQueryProxy>;
	jurorThought: DbSet<JurorThought, JurorThoughtQueryProxy>;
	juryOpinion: DbSet<JuryOpinion, JuryOpinionQueryProxy>;
	juryOpinionVote: DbSet<JuryOpinionVote, JuryOpinionVoteQueryProxy>;
	juryVerdict: DbSet<JuryVerdict, JuryVerdictQueryProxy>;
	juryVerdictVote: DbSet<JuryVerdictVote, JuryVerdictVoteQueryProxy>;
	law: DbSet<Law, LawQueryProxy>;
	lawBook: DbSet<LawBook, LawBookQueryProxy>;
	lawHouseSession: DbSet<LawHouseSession, LawHouseSessionQueryProxy>;
	lawHouseSessionProtocol: DbSet<LawHouseSessionProtocol, LawHouseSessionProtocolQueryProxy>;
	lawHouseSessionary: DbSet<LawHouseSessionary, LawHouseSessionaryQueryProxy>;
	legalDefinition: DbSet<LegalDefinition, LegalDefinitionQueryProxy>;
	legalEntity: DbSet<LegalEntity, LegalEntityQueryProxy>;
	lore: DbSet<Lore, LoreQueryProxy>;
	loreProposal: DbSet<LoreProposal, LoreProposalQueryProxy>;
	loreQuery: DbSet<LoreQuery, LoreQueryQueryProxy>;
	loreQuerySource: DbSet<LoreQuerySource, LoreQuerySourceQueryProxy>;
	mapTile: DbSet<MapTile, MapTileQueryProxy>;
	marketCycle: DbSet<MarketCycle, MarketCycleQueryProxy>;
	marketSegment: DbSet<MarketSegment, MarketSegmentQueryProxy>;
	marketSegmentCycle: DbSet<MarketSegmentCycle, MarketSegmentCycleQueryProxy>;
	metric: DbSet<Metric, MetricQueryProxy>;
	metricValue: DbSet<MetricValue, MetricValueQueryProxy>;
	militaryFacility: DbSet<MilitaryFacility, MilitaryFacilityQueryProxy>;
	militaryUnit: DbSet<MilitaryUnit, MilitaryUnitQueryProxy>;
	movement: DbSet<Movement, MovementQueryProxy>;
	office: DbSet<Office, OfficeQueryProxy>;
	officeCapacity: DbSet<OfficeCapacity, OfficeCapacityQueryProxy>;
	oracleProposal: DbSet<OracleProposal, OracleProposalQueryProxy>;
	plan: DbSet<Plan, PlanQueryProxy>;
	planShape: DbSet<PlanShape, PlanShapeQueryProxy>;
	player: DbSet<Player, PlayerQueryProxy>;
	plotBoundary: DbSet<PlotBoundary, PlotBoundaryQueryProxy>;
	preloadedPage: DbSet<PreloadedPage, PreloadedPageQueryProxy>;
	production: DbSet<Production, ProductionQueryProxy>;
	productionInput: DbSet<ProductionInput, ProductionInputQueryProxy>;
	productionOutput: DbSet<ProductionOutput, ProductionOutputQueryProxy>;
	property: DbSet<Property, PropertyQueryProxy>;
	propertyHistoricListingModifier: DbSet<PropertyHistoricListingModifier, PropertyHistoricListingModifierQueryProxy>;
	propertyOwner: DbSet<PropertyOwner, PropertyOwnerQueryProxy>;
	propertyType: DbSet<PropertyType, PropertyTypeQueryProxy>;
	publication: DbSet<Publication, PublicationQueryProxy>;
	resident: DbSet<Resident, ResidentQueryProxy>;
	residentAssessment: DbSet<ResidentAssessment, ResidentAssessmentQueryProxy>;
	residentAssessmentParameter: DbSet<ResidentAssessmentParameter, ResidentAssessmentParameterQueryProxy>;
	residentFigure: DbSet<ResidentFigure, ResidentFigureQueryProxy>;
	residentRelationship: DbSet<ResidentRelationship, ResidentRelationshipQueryProxy>;
	residentialDemand: DbSet<ResidentialDemand, ResidentialDemandQueryProxy>;
	residentialDemandRule: DbSet<ResidentialDemandRule, ResidentialDemandRuleQueryProxy>;
	square: DbSet<Square, SquareQueryProxy>;
	squareBoundary: DbSet<SquareBoundary, SquareBoundaryQueryProxy>;
	stockSeed: DbSet<StockSeed, StockSeedQueryProxy>;
	stockSeedRule: DbSet<StockSeedRule, StockSeedRuleQueryProxy>;
	street: DbSet<Street, StreetQueryProxy>;
	streetRoute: DbSet<StreetRoute, StreetRouteQueryProxy>;
	tenancy: DbSet<Tenancy, TenancyQueryProxy>;
	tokenSponsor: DbSet<TokenSponsor, TokenSponsorQueryProxy>;
	tokenUse: DbSet<TokenUse, TokenUseQueryProxy>;
	trade: DbSet<Trade, TradeQueryProxy>;
	tradeAsk: DbSet<TradeAsk, TradeAskQueryProxy>;
	tradeBid: DbSet<TradeBid, TradeBidQueryProxy>;
	trainRoute: DbSet<TrainRoute, TrainRouteQueryProxy>;
	trainRouteClass: DbSet<TrainRouteClass, TrainRouteClassQueryProxy>;
	trainRoutePath: DbSet<TrainRoutePath, TrainRoutePathQueryProxy>;
	trainStation: DbSet<TrainStation, TrainStationQueryProxy>;
	trainStationExit: DbSet<TrainStationExit, TrainStationExitQueryProxy>;
	trainStop: DbSet<TrainStop, TrainStopQueryProxy>;
	valuation: DbSet<Valuation, ValuationQueryProxy>;
	vote: DbSet<Vote, VoteQueryProxy>;
	waterBody: DbSet<WaterBody, WaterBodyQueryProxy>;
	waterBodyArea: DbSet<WaterBodyArea, WaterBodyAreaQueryProxy>;
	workContract: DbSet<WorkContract, WorkContractQueryProxy>;
	workJob: DbSet<WorkJob, WorkJobQueryProxy>;
	workOffer: DbSet<WorkOffer, WorkOfferQueryProxy>;

	constructor(private runContext: RunContext) {
		this.article = new DbSet<Article, ArticleQueryProxy>(Article, this.runContext);
		this.articleDraftAnswer = new DbSet<ArticleDraftAnswer, ArticleDraftAnswerQueryProxy>(ArticleDraftAnswer, this.runContext);
		this.articleDraftQuestion = new DbSet<ArticleDraftQuestion, ArticleDraftQuestionQueryProxy>(ArticleDraftQuestion, this.runContext);
		this.articleImage = new DbSet<ArticleImage, ArticleImageQueryProxy>(ArticleImage, this.runContext);
		this.articleOpinion = new DbSet<ArticleOpinion, ArticleOpinionQueryProxy>(ArticleOpinion, this.runContext);
		this.articleReference = new DbSet<ArticleReference, ArticleReferenceQueryProxy>(ArticleReference, this.runContext);
		this.bill = new DbSet<Bill, BillQueryProxy>(Bill, this.runContext);
		this.billHonestium = new DbSet<BillHonestium, BillHonestiumQueryProxy>(BillHonestium, this.runContext);
		this.borough = new DbSet<Borough, BoroughQueryProxy>(Borough, this.runContext);
		this.boroughAssessment = new DbSet<BoroughAssessment, BoroughAssessmentQueryProxy>(BoroughAssessment, this.runContext);
		this.boroughAssessmentParameter = new DbSet<BoroughAssessmentParameter, BoroughAssessmentParameterQueryProxy>(BoroughAssessmentParameter, this.runContext);
		this.boroughBoundary = new DbSet<BoroughBoundary, BoroughBoundaryQueryProxy>(BoroughBoundary, this.runContext);
		this.boroughDemand = new DbSet<BoroughDemand, BoroughDemandQueryProxy>(BoroughDemand, this.runContext);
		this.boroughDemandRule = new DbSet<BoroughDemandRule, BoroughDemandRuleQueryProxy>(BoroughDemandRule, this.runContext);
		this.bridge = new DbSet<Bridge, BridgeQueryProxy>(Bridge, this.runContext);
		this.building = new DbSet<Building, BuildingQueryProxy>(Building, this.runContext);
		this.cargoRoute = new DbSet<CargoRoute, CargoRouteQueryProxy>(CargoRoute, this.runContext);
		this.cargoRouteCapacity = new DbSet<CargoRouteCapacity, CargoRouteCapacityQueryProxy>(CargoRouteCapacity, this.runContext);
		this.chat = new DbSet<Chat, ChatQueryProxy>(Chat, this.runContext);
		this.chatInteraction = new DbSet<ChatInteraction, ChatInteractionQueryProxy>(ChatInteraction, this.runContext);
		this.city = new DbSet<City, CityQueryProxy>(City, this.runContext);
		this.commercialDemand = new DbSet<CommercialDemand, CommercialDemandQueryProxy>(CommercialDemand, this.runContext);
		this.commercialDemandRule = new DbSet<CommercialDemandRule, CommercialDemandRuleQueryProxy>(CommercialDemandRule, this.runContext);
		this.commodity = new DbSet<Commodity, CommodityQueryProxy>(Commodity, this.runContext);
		this.commodityCategory = new DbSet<CommodityCategory, CommodityCategoryQueryProxy>(CommodityCategory, this.runContext);
		this.commodityIcon = new DbSet<CommodityIcon, CommodityIconQueryProxy>(CommodityIcon, this.runContext);
		this.commodityRating = new DbSet<CommodityRating, CommodityRatingQueryProxy>(CommodityRating, this.runContext);
		this.commodityTradingUnit = new DbSet<CommodityTradingUnit, CommodityTradingUnitQueryProxy>(CommodityTradingUnit, this.runContext);
		this.commodityTransport = new DbSet<CommodityTransport, CommodityTransportQueryProxy>(CommodityTransport, this.runContext);
		this.company = new DbSet<Company, CompanyQueryProxy>(Company, this.runContext);
		this.companyAssessment = new DbSet<CompanyAssessment, CompanyAssessmentQueryProxy>(CompanyAssessment, this.runContext);
		this.companyAssessmentParameter = new DbSet<CompanyAssessmentParameter, CompanyAssessmentParameterQueryProxy>(CompanyAssessmentParameter, this.runContext);
		this.courtCase = new DbSet<CourtCase, CourtCaseQueryProxy>(CourtCase, this.runContext);
		this.courtCaseClaim = new DbSet<CourtCaseClaim, CourtCaseClaimQueryProxy>(CourtCaseClaim, this.runContext);
		this.courtCaseDefense = new DbSet<CourtCaseDefense, CourtCaseDefenseQueryProxy>(CourtCaseDefense, this.runContext);
		this.courtCaseReferenceDefinition = new DbSet<CourtCaseReferenceDefinition, CourtCaseReferenceDefinitionQueryProxy>(CourtCaseReferenceDefinition, this.runContext);
		this.courtCaseReferenceLaw = new DbSet<CourtCaseReferenceLaw, CourtCaseReferenceLawQueryProxy>(CourtCaseReferenceLaw, this.runContext);
		this.district = new DbSet<District, DistrictQueryProxy>(District, this.runContext);
		this.dwelling = new DbSet<Dwelling, DwellingQueryProxy>(Dwelling, this.runContext);
		this.epoch = new DbSet<Epoch, EpochQueryProxy>(Epoch, this.runContext);
		this.filledSquare = new DbSet<FilledSquare, FilledSquareQueryProxy>(FilledSquare, this.runContext);
		this.filledSquarePlot = new DbSet<FilledSquarePlot, FilledSquarePlotQueryProxy>(FilledSquarePlot, this.runContext);
		this.filledStreet = new DbSet<FilledStreet, FilledStreetQueryProxy>(FilledStreet, this.runContext);
		this.filledStreetPlot = new DbSet<FilledStreetPlot, FilledStreetPlotQueryProxy>(FilledStreetPlot, this.runContext);
		this.filledWaterBody = new DbSet<FilledWaterBody, FilledWaterBodyQueryProxy>(FilledWaterBody, this.runContext);
		this.filledWaterBodyPlot = new DbSet<FilledWaterBodyPlot, FilledWaterBodyPlotQueryProxy>(FilledWaterBodyPlot, this.runContext);
		this.historicListingGrade = new DbSet<HistoricListingGrade, HistoricListingGradeQueryProxy>(HistoricListingGrade, this.runContext);
		this.historicListingModifier = new DbSet<HistoricListingModifier, HistoricListingModifierQueryProxy>(HistoricListingModifier, this.runContext);
		this.impression = new DbSet<Impression, ImpressionQueryProxy>(Impression, this.runContext);
		this.itemContext = new DbSet<ItemContext, ItemContextQueryProxy>(ItemContext, this.runContext);
		this.itemContextFragment = new DbSet<ItemContextFragment, ItemContextFragmentQueryProxy>(ItemContextFragment, this.runContext);
		this.itemContextLink = new DbSet<ItemContextLink, ItemContextLinkQueryProxy>(ItemContextLink, this.runContext);
		this.juror = new DbSet<Juror, JurorQueryProxy>(Juror, this.runContext);
		this.jurorThought = new DbSet<JurorThought, JurorThoughtQueryProxy>(JurorThought, this.runContext);
		this.juryOpinion = new DbSet<JuryOpinion, JuryOpinionQueryProxy>(JuryOpinion, this.runContext);
		this.juryOpinionVote = new DbSet<JuryOpinionVote, JuryOpinionVoteQueryProxy>(JuryOpinionVote, this.runContext);
		this.juryVerdict = new DbSet<JuryVerdict, JuryVerdictQueryProxy>(JuryVerdict, this.runContext);
		this.juryVerdictVote = new DbSet<JuryVerdictVote, JuryVerdictVoteQueryProxy>(JuryVerdictVote, this.runContext);
		this.law = new DbSet<Law, LawQueryProxy>(Law, this.runContext);
		this.lawBook = new DbSet<LawBook, LawBookQueryProxy>(LawBook, this.runContext);
		this.lawHouseSession = new DbSet<LawHouseSession, LawHouseSessionQueryProxy>(LawHouseSession, this.runContext);
		this.lawHouseSessionProtocol = new DbSet<LawHouseSessionProtocol, LawHouseSessionProtocolQueryProxy>(LawHouseSessionProtocol, this.runContext);
		this.lawHouseSessionary = new DbSet<LawHouseSessionary, LawHouseSessionaryQueryProxy>(LawHouseSessionary, this.runContext);
		this.legalDefinition = new DbSet<LegalDefinition, LegalDefinitionQueryProxy>(LegalDefinition, this.runContext);
		this.legalEntity = new DbSet<LegalEntity, LegalEntityQueryProxy>(LegalEntity, this.runContext);
		this.lore = new DbSet<Lore, LoreQueryProxy>(Lore, this.runContext);
		this.loreProposal = new DbSet<LoreProposal, LoreProposalQueryProxy>(LoreProposal, this.runContext);
		this.loreQuery = new DbSet<LoreQuery, LoreQueryQueryProxy>(LoreQuery, this.runContext);
		this.loreQuerySource = new DbSet<LoreQuerySource, LoreQuerySourceQueryProxy>(LoreQuerySource, this.runContext);
		this.mapTile = new DbSet<MapTile, MapTileQueryProxy>(MapTile, this.runContext);
		this.marketCycle = new DbSet<MarketCycle, MarketCycleQueryProxy>(MarketCycle, this.runContext);
		this.marketSegment = new DbSet<MarketSegment, MarketSegmentQueryProxy>(MarketSegment, this.runContext);
		this.marketSegmentCycle = new DbSet<MarketSegmentCycle, MarketSegmentCycleQueryProxy>(MarketSegmentCycle, this.runContext);
		this.metric = new DbSet<Metric, MetricQueryProxy>(Metric, this.runContext);
		this.metricValue = new DbSet<MetricValue, MetricValueQueryProxy>(MetricValue, this.runContext);
		this.militaryFacility = new DbSet<MilitaryFacility, MilitaryFacilityQueryProxy>(MilitaryFacility, this.runContext);
		this.militaryUnit = new DbSet<MilitaryUnit, MilitaryUnitQueryProxy>(MilitaryUnit, this.runContext);
		this.movement = new DbSet<Movement, MovementQueryProxy>(Movement, this.runContext);
		this.office = new DbSet<Office, OfficeQueryProxy>(Office, this.runContext);
		this.officeCapacity = new DbSet<OfficeCapacity, OfficeCapacityQueryProxy>(OfficeCapacity, this.runContext);
		this.oracleProposal = new DbSet<OracleProposal, OracleProposalQueryProxy>(OracleProposal, this.runContext);
		this.plan = new DbSet<Plan, PlanQueryProxy>(Plan, this.runContext);
		this.planShape = new DbSet<PlanShape, PlanShapeQueryProxy>(PlanShape, this.runContext);
		this.player = new DbSet<Player, PlayerQueryProxy>(Player, this.runContext);
		this.plotBoundary = new DbSet<PlotBoundary, PlotBoundaryQueryProxy>(PlotBoundary, this.runContext);
		this.preloadedPage = new DbSet<PreloadedPage, PreloadedPageQueryProxy>(PreloadedPage, this.runContext);
		this.production = new DbSet<Production, ProductionQueryProxy>(Production, this.runContext);
		this.productionInput = new DbSet<ProductionInput, ProductionInputQueryProxy>(ProductionInput, this.runContext);
		this.productionOutput = new DbSet<ProductionOutput, ProductionOutputQueryProxy>(ProductionOutput, this.runContext);
		this.property = new DbSet<Property, PropertyQueryProxy>(Property, this.runContext);
		this.propertyHistoricListingModifier = new DbSet<PropertyHistoricListingModifier, PropertyHistoricListingModifierQueryProxy>(PropertyHistoricListingModifier, this.runContext);
		this.propertyOwner = new DbSet<PropertyOwner, PropertyOwnerQueryProxy>(PropertyOwner, this.runContext);
		this.propertyType = new DbSet<PropertyType, PropertyTypeQueryProxy>(PropertyType, this.runContext);
		this.publication = new DbSet<Publication, PublicationQueryProxy>(Publication, this.runContext);
		this.resident = new DbSet<Resident, ResidentQueryProxy>(Resident, this.runContext);
		this.residentAssessment = new DbSet<ResidentAssessment, ResidentAssessmentQueryProxy>(ResidentAssessment, this.runContext);
		this.residentAssessmentParameter = new DbSet<ResidentAssessmentParameter, ResidentAssessmentParameterQueryProxy>(ResidentAssessmentParameter, this.runContext);
		this.residentFigure = new DbSet<ResidentFigure, ResidentFigureQueryProxy>(ResidentFigure, this.runContext);
		this.residentRelationship = new DbSet<ResidentRelationship, ResidentRelationshipQueryProxy>(ResidentRelationship, this.runContext);
		this.residentialDemand = new DbSet<ResidentialDemand, ResidentialDemandQueryProxy>(ResidentialDemand, this.runContext);
		this.residentialDemandRule = new DbSet<ResidentialDemandRule, ResidentialDemandRuleQueryProxy>(ResidentialDemandRule, this.runContext);
		this.square = new DbSet<Square, SquareQueryProxy>(Square, this.runContext);
		this.squareBoundary = new DbSet<SquareBoundary, SquareBoundaryQueryProxy>(SquareBoundary, this.runContext);
		this.stockSeed = new DbSet<StockSeed, StockSeedQueryProxy>(StockSeed, this.runContext);
		this.stockSeedRule = new DbSet<StockSeedRule, StockSeedRuleQueryProxy>(StockSeedRule, this.runContext);
		this.street = new DbSet<Street, StreetQueryProxy>(Street, this.runContext);
		this.streetRoute = new DbSet<StreetRoute, StreetRouteQueryProxy>(StreetRoute, this.runContext);
		this.tenancy = new DbSet<Tenancy, TenancyQueryProxy>(Tenancy, this.runContext);
		this.tokenSponsor = new DbSet<TokenSponsor, TokenSponsorQueryProxy>(TokenSponsor, this.runContext);
		this.tokenUse = new DbSet<TokenUse, TokenUseQueryProxy>(TokenUse, this.runContext);
		this.trade = new DbSet<Trade, TradeQueryProxy>(Trade, this.runContext);
		this.tradeAsk = new DbSet<TradeAsk, TradeAskQueryProxy>(TradeAsk, this.runContext);
		this.tradeBid = new DbSet<TradeBid, TradeBidQueryProxy>(TradeBid, this.runContext);
		this.trainRoute = new DbSet<TrainRoute, TrainRouteQueryProxy>(TrainRoute, this.runContext);
		this.trainRouteClass = new DbSet<TrainRouteClass, TrainRouteClassQueryProxy>(TrainRouteClass, this.runContext);
		this.trainRoutePath = new DbSet<TrainRoutePath, TrainRoutePathQueryProxy>(TrainRoutePath, this.runContext);
		this.trainStation = new DbSet<TrainStation, TrainStationQueryProxy>(TrainStation, this.runContext);
		this.trainStationExit = new DbSet<TrainStationExit, TrainStationExitQueryProxy>(TrainStationExit, this.runContext);
		this.trainStop = new DbSet<TrainStop, TrainStopQueryProxy>(TrainStop, this.runContext);
		this.valuation = new DbSet<Valuation, ValuationQueryProxy>(Valuation, this.runContext);
		this.vote = new DbSet<Vote, VoteQueryProxy>(Vote, this.runContext);
		this.waterBody = new DbSet<WaterBody, WaterBodyQueryProxy>(WaterBody, this.runContext);
		this.waterBodyArea = new DbSet<WaterBodyArea, WaterBodyAreaQueryProxy>(WaterBodyArea, this.runContext);
		this.workContract = new DbSet<WorkContract, WorkContractQueryProxy>(WorkContract, this.runContext);
		this.workJob = new DbSet<WorkJob, WorkJobQueryProxy>(WorkJob, this.runContext);
		this.workOffer = new DbSet<WorkOffer, WorkOfferQueryProxy>(WorkOffer, this.runContext);
	}

	findSet(modelType) {
		for (let key in this) {
			if (this[key] instanceof DbSet) {
				if ((this[key] as any).modelConstructor == modelType) {
					return this[key];
				}
			}
		}
	}

	views = {
		residentEvent: new ViewSet<ResidentEventView, ResidentEventViewProxy>(ResidentEventView),
		residentAssessmentMatch: new ViewSet<ResidentAssessmentMatchView, ResidentAssessmentMatchViewProxy>(ResidentAssessmentMatchView),
		residentAssessmentParameterDistribution: new ViewSet<ResidentAssessmentParameterDistributionView, ResidentAssessmentParameterDistributionViewProxy>(ResidentAssessmentParameterDistributionView),
		blockTouches: new ViewSet<BlockTouchesView, BlockTouchesViewProxy>(BlockTouchesView),
		playerPosition: new ViewSet<PlayerPositionView, PlayerPositionViewProxy>(PlayerPositionView),
		commoditySymbolTicker: new ViewSet<CommoditySymbolTickerView, CommoditySymbolTickerViewProxy>(CommoditySymbolTickerView),
		commoditySheet: new ViewSet<CommoditySheetView, CommoditySheetViewProxy>(CommoditySheetView)
	}
};