import { DbContext } from "../managed/database";
import { Point } from "../../interface/point";
import { calculateDanwinstonShapePath } from "../../interface/line";
import { TrafficConfiguration } from "./configuration";
import { RailEdge, RailGraph, entryNode, exitNode } from "./graph";

// the walkable street network: one node per distinct pixel any street's drawn (curved) path passes
// through, connected to its immediate neighbours along that path at full walking speed. two streets
// that cross end up sharing the exact same pixel (and therefore the same node), which is what wires
// an intersection into the graph without any special-casing. these nodes get merged directly into
// the main travel graph (see mergeStreetGraph below) - a resident's route is only ever fast while
// it's actually following a mapped street, not an arbitrary straight line that might cross terrain
// no street was ever drawn over (a cliff, a river, ...).
export interface StreetGraph {
	adjacency: Map<string, RailEdge[]>;
	pixels: Map<string, Point>;
}

export async function buildStreetGraph(database: DbContext): Promise<StreetGraph> {
	const adjacency = new Map<string, RailEdge[]>();
	const pixels = new Map<string, Point>();

	const addEdge = (from: string, to: string, cost: number) => {
		if (!adjacency.has(from)) {
			adjacency.set(from, []);
		}

		adjacency.get(from).push({ to, cost, kind: 'walk' });
	};

	const streets = await database.street.where(street => street.deactivated == null).toArray();

	for (let street of streets) {
		const route = await street.activeRoute.fetch();
		const path = route?.path ? Point.unpack(route.path) : [];

		if (path.length < 2) {
			continue;
		}

		// resolved to pixels (not just the drawn path's control points), so a walker can join or
		// leave this street at any point along its length, not only at the handful of points that
		// happen to define its shape
		const walked = calculateDanwinstonShapePath(path, false);

		for (let pixel of walked) {
			pixels.set(pixel.pack(), pixel);
		}

		for (let index = 0; index < walked.length - 1; index++) {
			const from = walked[index];
			const to = walked[index + 1];
			const cost = from.distance(to) / TrafficConfiguration.walkingSpeedUnitsPerSecond;

			addEdge(from.pack(), to.pack(), cost);
			addEdge(to.pack(), from.pack(), cost);
		}
	}

	return { adjacency, pixels };
}

export interface NearbyPixel {
	key: string;
	point: Point;
	distance: number;
}

export const offStreetCost = (distance: number) =>
	distance * TrafficConfiguration.offStreetWalkingSlowdownFactor / TrafficConfiguration.walkingSpeedUnitsPerSecond;

// finds every street pixel within walking reach (`maxOffStreetWalkDistanceUnits`) of an arbitrary
// point - how a trip actually gets onto (or off) the street network to cover ground at full walking
// speed instead of the slow off-street pace. walking further than this to reach a street is never
// worth it anyway once it's 25x slower, so the search doesn't need to be unbounded - a trip with no
// street in reach just walks the whole way off-street instead (see RouteFinder's direct edges, which
// are always available, at any distance). results are cached per point, since the same homes,
// workplaces and stations are queried repeatedly across many movements.
export class StreetProximityIndex {
	private cache = new Map<string, NearbyPixel[]>();

	constructor(
		private graph: StreetGraph
	) {}

	nearby(point: Point): NearbyPixel[] {
		const key = point.pack();

		if (this.cache.has(key)) {
			return this.cache.get(key);
		}

		const result: NearbyPixel[] = [];

		for (let [pixelKey, pixel] of this.graph.pixels) {
			const distance = point.distance(pixel);

			if (distance <= TrafficConfiguration.maxOffStreetWalkDistanceUnits) {
				result.push({ key: pixelKey, point: pixel, distance });
			}
		}

		this.cache.set(key, result);

		return result;
	}
}

export interface TravelGraph extends RailGraph {
	// every pixel any mapped street passes through, keyed the same way as in `adjacency` - lets the
	// route finder recognise a node as "on the street network" and look up where it actually is
	streetPixels: Map<string, Point>;
}

// merges the street network into the rail graph's adjacency, and wires every station's entry/exit
// into whichever street pixels are within walking reach of it - so a route can walk street-to-train
// and train-to-street at full speed, not just start or end a trip on the street network (a direct,
// always-available off-street walk to/from any station is still added per-movement in
// RouteFinder - this is purely the fast path for when a mapped street actually reaches the station).
export function mergeStreetGraph(rail: RailGraph, street: StreetGraph, proximity: StreetProximityIndex): TravelGraph {
	const adjacency = new Map(rail.adjacency);

	for (let [key, edges] of street.adjacency) {
		adjacency.set(key, edges);
	}

	const addEdge = (from: string, to: string, cost: number) => {
		if (!adjacency.has(from)) {
			adjacency.set(from, []);
		}

		adjacency.get(from).push({ to, cost, kind: 'walk' });
	};

	for (let station of rail.stationsById.values()) {
		for (let pixel of proximity.nearby(station.position)) {
			const cost = offStreetCost(pixel.distance);

			addEdge(pixel.key, entryNode(station.id), cost);
			addEdge(exitNode(station.id), pixel.key, cost);
		}
	}

	return { adjacency, stationsById: rail.stationsById, routeNamesById: rail.routeNamesById, streetPixels: street.pixels };
}
