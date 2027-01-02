import { setImmediate } from "timers/promises";
import { Logger } from "@acryps/log";
import { Point } from "../../interface/point";
import { stationIdOfNode } from "./graph";
import { RouteFinder } from "./route-finder";
import { Movement, MovementKind } from "./movements";
import { PropertyPointResolver } from "./property-point";
import { StreetProximityIndex, TravelGraph } from "./street-graph";

// how many movements to route between progress log lines - routing tens of thousands of movements
// against a citywide street graph can take a while, and a silent multi-minute gap looks identical
// to a hang (worker.ts's watchdog now resets its stuck-detection timer on every line a dispatch
// logs), so this also doubles as the heartbeat that keeps a slow-but-healthy run from being killed
const progressLogInterval = 500;

// how many movements to route between event loop yields - this runs inside a worker dispatched
// through WorkerDispatch (see traffic/index.ts), which now has a watchdog that force-terminates a
// dispatch that's overrun maxDispatchDuration (worker.ts); every `points.resolve` await along the way
// settles from cache on the same microtask tick, so without an explicit macrotask yield here, routing
// tens of thousands of movements back-to-back could occupy the event loop for the full run and leave
// the worker unable to flush logs, answer messages, or otherwise respond while it's in flight
const yieldInterval = 200;

export interface SegmentStats {
	routeId: string;
	fromStationId: string;
	toStationId: string;
	weeklyTrips: number;
}

export interface StationStats {
	stationId: string;
	boarded: number;
	alighted: number;
	passed: number;
	transfers: number;
}

// the walked part of a single movement's route - either from the origin to the first station it
// boards at, or from the last station it alights at to the destination (a movement that never
// touches the rail network produces exactly one of these, covering the whole trip). `path` traces
// every street pixel actually crossed (from and to inclusive), not just the leg's two ends, so the
// map layer can draw the real street-following walk instead of a straight line over it.
export interface WalkSegment {
	from: Point;
	to: Point;
	path: Point[];
	kind: MovementKind;
}

export interface TrafficReport {
	segments: Map<string, SegmentStats>;
	stations: Map<string, StationStats>;
	walks: WalkSegment[];
	unroutable: number;
	totalMovements: number;
}

const ensureStation = (stations: Map<string, StationStats>, stationId: string): StationStats => {
	if (!stations.has(stationId)) {
		stations.set(stationId, { stationId, boarded: 0, alighted: 0, passed: 0, transfers: 0 });
	}

	return stations.get(stationId);
};

// runs every movement through A*, then walks the resulting path to tally, per station, how many
// weekly trips board, alight, pass through (stay on board while the train stops there) or transfer
// there, and per track segment (a route's two directions combined), how many weekly trips use it.
export async function aggregateMovements(
	graph: TravelGraph,
	movements: Movement[],
	points: PropertyPointResolver,
	proximity: StreetProximityIndex,
	logger?: Logger
): Promise<TrafficReport> {
	const finder = new RouteFinder(graph, proximity);

	// resolves where a 'walk' edge's target node actually is - 'destination', a rail station's
	// entry/exit, or a street pixel (anything not recognised as the first two)
	const positionOf = (node: string, toPoint: Point): Point => {
		if (node == 'destination') {
			return toPoint;
		}

		const stationId = stationIdOfNode(node);

		return stationId ? graph.stationsById.get(stationId).position : graph.streetPixels.get(node);
	};

	const segments = new Map<string, SegmentStats>();
	const stations = new Map<string, StationStats>();
	const walks: WalkSegment[] = [];

	let unroutable = 0;

	for (let movementIndex = 0; movementIndex < movements.length; movementIndex++) {
		const movement = movements[movementIndex];

		if (movementIndex > 0 && movementIndex % progressLogInterval == 0) {
			logger?.log(`routed ${movementIndex}/${movements.length} movements (${unroutable} unroutable so far, ${finder.cacheSize} distinct property pairs cached)`);
		}

		if (movementIndex > 0 && movementIndex % yieldInterval == 0) {
			await setImmediate();
		}

		const fromPoint = await points.resolve(movement.fromPropertyId);
		const toPoint = await points.resolve(movement.toPropertyId);

		if (!fromPoint || !toPoint) {
			unroutable++;
			continue;
		}

		const path = finder.findRoute(movement.fromPropertyId, fromPoint, movement.toPropertyId, toPoint);

		if (!path) {
			unroutable++;
			continue;
		}

		// tracks where the current walking leg started (origin, or wherever the last train ride
		// ended) and every street pixel it's crossed since, so a whole leg - however many street-pixel
		// hops it's actually made of - still turns into one reported walk, tracing the real route
		let position = fromPoint;
		let legPixels: Point[] = [];

		for (let index = 0; index < path.edges.length; index++) {
			const edge = path.edges[index];

			if (edge.kind == 'walk') {
				const reachesNetworkOrDestination = edge.to == 'destination' || !!stationIdOfNode(edge.to);
				const point = positionOf(edge.to, toPoint);

				if (!reachesNetworkOrDestination) {
					// mid-leg hop onto the next street pixel - not the end of the leg yet
					legPixels.push(point);
					continue;
				}

				walks.push({ from: position, to: point, path: [position, ...legPixels, point], kind: movement.kind });
				position = point;
				legPixels = [];
			} else if (edge.kind == 'board') {
				ensureStation(stations, edge.stationId).boarded += movement.weeklyTrips;
			} else if (edge.kind == 'alight') {
				ensureStation(stations, edge.stationId).alighted += movement.weeklyTrips;
			} else if (edge.kind == 'transfer') {
				ensureStation(stations, edge.transferStationId).transfers += movement.weeklyTrips;
			} else if (edge.kind == 'ride') {
				const stationPair = [edge.fromStationId, edge.toStationId].sort();
				const segmentKey = `${edge.routeId}:${stationPair[0]}:${stationPair[1]}`;

				if (!segments.has(segmentKey)) {
					segments.set(segmentKey, {
						routeId: edge.routeId,
						fromStationId: stationPair[0],
						toStationId: stationPair[1],
						weeklyTrips: 0
					});
				}

				segments.get(segmentKey).weeklyTrips += movement.weeklyTrips;

				// still on the same service for the next edge too -> the train stops here, but this
				// rider neither boards nor alights, they just pass through
				const next = path.edges[index + 1];

				if (next?.kind == 'ride' && next.routeId == edge.routeId && next.direction == edge.direction) {
					ensureStation(stations, edge.toStationId).passed += movement.weeklyTrips;
				}

				position = graph.stationsById.get(edge.toStationId).position;
			}
		}
	}

	logger?.log(`routed ${movements.length}/${movements.length} movements (${unroutable} unroutable, ${finder.cacheSize} distinct property pairs cached)`);

	return { segments, stations, walks, unroutable, totalMovements: movements.length };
}
