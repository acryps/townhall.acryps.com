import { Point } from "../../interface/point";
import { TrafficConfiguration } from "./configuration";
import { findPath, PathResult } from "./astar";
import { RailEdge, entryNode, exitNode, stationIdOfNode } from "./graph";
import { offStreetCost, StreetProximityIndex, TravelGraph } from "./street-graph";

// wraps the merged rail + street graph with the two walking edges every journey needs - origin to
// the street/rail network, network to destination - plus a direct walk that's always available, no
// matter the distance, for whenever no street helps - and caches results per property pair, since
// many residents share the same home or workplace.
//
// walking off a mapped street is always possible, just slow (see offStreetWalkingSlowdownFactor in
// configuration.ts) - `proximity` additionally offers a short, bounded walk directly onto (or off)
// a mapped street (see maxOffStreetWalkDistanceUnits), which is how a trip actually gets to use a
// street's full walking speed for the distance it covers, instead of walking the whole way at the
// slow off-street pace.
export class RouteFinder {
	private cache = new Map<string, PathResult<RailEdge> | null>();

	constructor(
		private graph: TravelGraph,
		private proximity: StreetProximityIndex
	) {}

	get cacheSize() {
		return this.cache.size;
	}

	findRoute(fromId: string, fromPoint: Point, toId: string, toPoint: Point): PathResult<RailEdge> | null {
		const key = `${fromId}->${toId}`;

		if (this.cache.has(key)) {
			return this.cache.get(key);
		}

		const getNeighbors = (node: string): RailEdge[] => {
			if (node == 'origin') {
				const edges: RailEdge[] = [
					{ to: 'destination', cost: offStreetCost(fromPoint.distance(toPoint)), kind: 'walk' }
				];

				for (let station of this.graph.stationsById.values()) {
					edges.push({ to: entryNode(station.id), cost: offStreetCost(fromPoint.distance(station.position)), kind: 'walk' });
				}

				for (let pixel of this.proximity.nearby(fromPoint)) {
					edges.push({ to: pixel.key, cost: offStreetCost(pixel.distance), kind: 'walk' });
				}

				return edges;
			}

			const staticEdges = this.graph.adjacency.get(node) ?? [];
			const pixel = this.graph.streetPixels.get(node);

			if (pixel) {
				return [...staticEdges, { to: 'destination', cost: offStreetCost(pixel.distance(toPoint)), kind: 'walk' }];
			}

			if (node.startsWith('exit:')) {
				const station = this.graph.stationsById.get(stationIdOfNode(node));

				return [...staticEdges, { to: 'destination', cost: offStreetCost(station.position.distance(toPoint)), kind: 'walk' }];
			}

			return staticEdges;
		};

		const heuristic = (node: string): number => {
			if (node == 'destination') {
				return 0;
			}

			if (node == 'origin') {
				return fromPoint.distance(toPoint) / TrafficConfiguration.heuristicTrainSpeedUnitsPerSecond;
			}

			const stationId = stationIdOfNode(node);
			const position = stationId
				? this.graph.stationsById.get(stationId).position
				: this.graph.streetPixels.get(node) ?? toPoint;

			return position.distance(toPoint) / TrafficConfiguration.heuristicTrainSpeedUnitsPerSecond;
		};

		const result = findPath('origin', 'destination', getNeighbors, heuristic);

		this.cache.set(key, result);

		return result;
	}
}
