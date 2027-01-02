import { Logger } from "@acryps/log";
import { DbContext } from "../managed/database";
import { WorkerDispatch, WorkerHandle } from "../worker";
import { Task } from "../scheduler";
import { buildRailGraph } from "./graph";
import { bridgeWalkableGraphs, buildSquareGraph, buildStreetGraph, mergeStreetGraph, mergeWalkableGraphs, StreetProximityIndex } from "./street-graph";
import { buildMovements } from "./movements";
import { aggregateMovements } from "./aggregate";
import { printTrafficReport } from "./report";
import { PropertyPointResolver } from "./property-point";
import { TrafficConfiguration } from "./configuration";
import { buildTrafficShapes } from "./shapes";
import { Shape } from "../../interface/shape";
import { collectTrafficSamples } from "./sample";
import { TrafficAnalysisSampleModel } from "../areas/train/analysis.view";

export interface TrafficAnalysisResult {
	shapes: Shape[];
	samples: TrafficAnalysisSampleModel[];
}

// runs the whole rail traffic analysis on a worker thread (see WorkerDispatch in ../worker), prints
// the result to the console, builds the shapes served by TrafficTileServer as the "traffic" map
// layer, and picks a handful of example journeys for the /train/analyze page. run periodically by
// `TrafficAnalysisTask` below; the result is cached on this class by the caller, since the worker
// thread's own copy of the class is discarded once it exits - this is also why the analyze page reads
// from here instead of calling collectTrafficSamples itself: everything it needs (the rail graph,
// resident/property resolution) was already built for the main report.
export class TrafficAnalysisWorkerHandle extends WorkerHandle {
	static shapes: Shape[] = [];
	static samples: TrafficAnalysisSampleModel[] = [];

	static async dispatch(logger: Logger, database: DbContext): Promise<TrafficAnalysisResult> {
		const points = new PropertyPointResolver(database);

		const classes = await database.trainRouteClass.toArray();
		TrafficConfiguration.heuristicTrainSpeedUnitsPerSecond = Math.max(
			TrafficConfiguration.walkingSpeedUnitsPerSecond,
			...classes.map(trainRouteClass => trainRouteClass.trainSpeedUnitsPerSecond ?? 0)
		);

		logger.log('building rail graph');
		const rail = await buildRailGraph(database, points);
		logger.log(`rail graph built: ${rail.stationsById.size} stations, ${rail.adjacency.size} nodes`);

		logger.log('building street graph');
		const streets = await buildStreetGraph(database, logger);

		logger.log('building square graph');
		const squares = await buildSquareGraph(database, logger);

		// squares don't share pixel coordinates with any street's path, so they need an explicit
		// bridge (onto the street-only proximity index) to actually connect into the network, on top
		// of just being unioned into it
		const streetProximity = new StreetProximityIndex(streets);
		const bridges = bridgeWalkableGraphs(streetProximity, squares);
		const walkable = mergeWalkableGraphs(streets, squares, bridges);

		const proximity = new StreetProximityIndex(walkable);
		const graph = await mergeStreetGraph(rail, walkable, proximity, logger);

		logger.log('collecting weekly movements');
		const movements = await buildMovements(database, points);
		logger.log(`collected ${movements.length} distinct movements`);

		logger.log(`routing ${movements.length} distinct movements`);
		const report = await aggregateMovements(graph, movements, points, proximity, logger);

		printTrafficReport(logger, graph, report);

		logger.log('building traffic map layer shapes');
		const shapes = await buildTrafficShapes(database, graph, report);
		logger.log(`built ${shapes.length} map layer shapes`);

		logger.log('collecting traffic analysis samples');
		const samples = await collectTrafficSamples(database, graph, points, 20, proximity);
		logger.log(`collected ${samples.length} traffic analysis samples`);

		return { shapes, samples };
	}
}

// re-runs the traffic analysis on a worker thread periodically, keeping the cached shapes/samples fresh
export class TrafficAnalysisTask extends Task {
	usesWorker = true;

	async run() {
		const result = await WorkerDispatch.dispatch<TrafficAnalysisResult>(TrafficAnalysisWorkerHandle);

		TrafficAnalysisWorkerHandle.shapes = result.shapes;
		TrafficAnalysisWorkerHandle.samples = result.samples;

		return 1000 * 60 * 60;
	}
}
