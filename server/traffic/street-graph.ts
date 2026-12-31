import { DbContext } from "../managed/database";
import { Point } from "../../interface/point";
import { calculateDanwinstonShapePath } from "../../interface/line";
import { TrafficConfiguration } from "./configuration";
import { findPath } from "./astar";

interface StreetEdge {
	to: string;
	cost: number;
	kind: 'street';
}

// the walkable street network: one node per distinct pixel any street's drawn (curved) path passes
// through, connected to its immediate neighbours along that path at full walking speed. two streets
// that cross end up sharing the exact same pixel (and therefore the same node), which is what wires
// an intersection into the graph without any special-casing.
export interface StreetGraph {
	adjacency: Map<string, StreetEdge[]>;
	pixels: Map<string, Point>;
}

export async function buildStreetGraph(database: DbContext): Promise<StreetGraph> {
	const adjacency = new Map<string, StreetEdge[]>();
	const pixels = new Map<string, Point>();

	const addEdge = (from: string, to: string, cost: number) => {
		if (!adjacency.has(from)) {
			adjacency.set(from, []);
		}

		adjacency.get(from).push({ to, cost, kind: 'street' });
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

interface NearestStreetPixel {
	key: string;
	point: Point;
}

// turns the raw street graph into actual point-to-point walking times: off-street (eg. cutting
// across a plot to reach the nearest street, or the whole trip if no street helps) costs
// `offStreetWalkingSlowdownFactor` times as much per unit distance as walking an actual street does.
// results are cached per point and per point pair, since the same handful of homes, offices and
// stations are queried over and over across many movements.
export class WalkTimeResolver {
	private nearestCache = new Map<string, NearestStreetPixel | null>();
	private timeCache = new Map<string, number>();

	constructor(
		private graph: StreetGraph
	) {}

	private nearestPixel(point: Point): NearestStreetPixel | null {
		const key = point.pack();

		if (this.nearestCache.has(key)) {
			return this.nearestCache.get(key);
		}

		let nearest: NearestStreetPixel | null = null;
		let nearestDistance = Infinity;

		for (let [pixelKey, pixel] of this.graph.pixels) {
			const distance = point.distance(pixel);

			if (distance < nearestDistance) {
				nearestDistance = distance;
				nearest = { key: pixelKey, point: pixel };
			}
		}

		this.nearestCache.set(key, nearest);

		return nearest;
	}

	private offStreetCost(distance: number) {
		return distance * TrafficConfiguration.offStreetWalkingSlowdownFactor / TrafficConfiguration.walkingSpeedUnitsPerSecond;
	}

	// walking time between two arbitrary points - whichever is faster of walking there directly
	// (off-street the whole way) or detouring onto the street network to cover as much ground as
	// possible at full speed
	time(from: Point, to: Point): number {
		const key = `${from.pack()}->${to.pack()}`;

		if (this.timeCache.has(key)) {
			return this.timeCache.get(key);
		}

		const direct = this.offStreetCost(from.distance(to));

		const fromPixel = this.nearestPixel(from);
		const toPixel = this.nearestPixel(to);

		let best = direct;

		if (fromPixel && toPixel) {
			const onStreetCost = fromPixel.key == toPixel.key
				? 0
				: findPath(
					fromPixel.key,
					toPixel.key,
					node => this.graph.adjacency.get(node) ?? [],
					node => (this.graph.pixels.get(node) ?? toPixel.point).distance(toPixel.point) / TrafficConfiguration.walkingSpeedUnitsPerSecond
				)?.cost;

			if (onStreetCost != null) {
				const viaStreet = this.offStreetCost(from.distance(fromPixel.point) + to.distance(toPixel.point)) + onStreetCost;

				best = Math.min(best, viaStreet);
			}
		}

		this.timeCache.set(key, best);

		return best;
	}
}
