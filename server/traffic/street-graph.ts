import { setImmediate } from "timers/promises";
import { Logger } from "@acryps/log";
import { DbContext } from "../managed/database";
import { Point } from "../../interface/point";
import { calculateDanwinstonShapePath } from "../../interface/line";
import { fetchActiveSquareShapes } from "../map/fill/square";
import { TrafficConfiguration } from "./configuration";
import { RailEdge, RailGraph, entryNode, exitNode } from "./graph";

// how many streets/stations to process between event loop yields while building/merging the street
// graph - this runs inside a worker dispatched through WorkerDispatch (see traffic/index.ts), and a
// long, uninterrupted synchronous stretch here would leave it unable to flush logs or respond while
// in flight (see the same concern, in more detail, on aggregate.ts's yieldInterval)
const yieldInterval = 50;

// the walkable street network: every street's drawn (curved) path is walked pixel by pixel, then
// thinned down to a node every `streetNodeSpacingUnits` (connected by a straight line, approximating
// the street's actual curve for that short a stretch) - routing a node per pixel doesn't scale, a
// single street can easily be thousands of pixels long. any pixel more than one street actually
// passes through is always kept as a node regardless of spacing, so two streets that cross still
// end up sharing a node - that's what wires an intersection into the graph without any special-
// casing. these nodes get merged directly into the main travel graph (see mergeStreetGraph below) -
// a resident's route is only ever fast while it's actually following a mapped street, not an
// arbitrary straight line that might cross terrain no street was ever drawn over (a cliff, a
// river, ...).
export interface StreetGraph {
	adjacency: Map<string, RailEdge[]>;
	pixels: Map<string, Point>;
}

export async function buildStreetGraph(database: DbContext, logger?: Logger): Promise<StreetGraph> {
	const adjacency = new Map<string, RailEdge[]>();
	const pixels = new Map<string, Point>();

	const addEdge = (from: string, to: string, cost: number) => {
		if (!adjacency.has(from)) {
			adjacency.set(from, []);
		}

		adjacency.get(from).push({ to, cost, kind: 'walk' });
	};

	const streets = await database.street.where(street => street.deactivated == null).toArray();

	// first pass: walk every street's path into pixels (not just the drawn path's control points,
	// so a walker can join or leave at any point the spacing below keeps as a node), and count how
	// many distinct streets pass through each one - anything more than one is an intersection, and
	// has to stay a node no matter where it falls relative to the regular spacing
	const walkedByStreet: Point[][] = [];
	const streetCountByPixel = new Map<string, number>();

	for (let streetIndex = 0; streetIndex < streets.length; streetIndex++) {
		if (streetIndex > 0 && streetIndex % yieldInterval == 0) {
			await setImmediate();
		}

		const street = streets[streetIndex];
		const route = await street.activeRoute.fetch();
		const path = route?.path ? Point.unpack(route.path) : [];

		if (path.length < 2) {
			walkedByStreet.push([]);
			continue;
		}

		const walked = calculateDanwinstonShapePath(path, false);
		walkedByStreet.push(walked);

		for (let key of new Set(walked.map(pixel => pixel.pack()))) {
			streetCountByPixel.set(key, (streetCountByPixel.get(key) ?? 0) + 1);
		}
	}

	let totalPixels = 0;
	let totalNodes = 0;

	// second pass: thin each street down to its actual nodes and connect them in sequence
	for (let streetIndex = 0; streetIndex < walkedByStreet.length; streetIndex++) {
		if (streetIndex > 0 && streetIndex % yieldInterval == 0) {
			await setImmediate();
		}

		const walked = walkedByStreet[streetIndex];
		totalPixels += walked.length;

		if (!walked.length) {
			continue;
		}

		const nodeIndices = [0];

		for (let index = 1; index < walked.length - 1; index++) {
			const sinceLastNode = index - nodeIndices[nodeIndices.length - 1];
			const isIntersection = streetCountByPixel.get(walked[index].pack()) > 1;

			if (isIntersection || sinceLastNode >= TrafficConfiguration.streetNodeSpacingUnits) {
				nodeIndices.push(index);
			}
		}

		if (nodeIndices[nodeIndices.length - 1] != walked.length - 1) {
			nodeIndices.push(walked.length - 1);
		}

		const nodes = nodeIndices.map(index => walked[index]);
		totalNodes += nodes.length;

		for (let node of nodes) {
			pixels.set(node.pack(), node);
		}

		for (let index = 0; index < nodes.length - 1; index++) {
			const from = nodes[index];
			const to = nodes[index + 1];
			const cost = from.distance(to) / TrafficConfiguration.walkingSpeedUnitsPerSecond;

			addEdge(from.pack(), to.pack(), cost);
			addEdge(to.pack(), from.pack(), cost);
		}
	}

	logger?.log(`street graph: ${streets.length} streets, ${totalPixels} pixels thinned to ${totalNodes} nodes`);

	return { adjacency, pixels };
}

// squares are "easy walking zones" - open plazas a resident can cross freely at full walking speed,
// not just a line to follow like a street. built from the squares' active filled plots (the same
// committed area the square map layer itself renders, obstacles already carved out - see
// fetchActiveSquareShapes in map/fill/square.ts), not the raw drawn boundary, since the boundary can
// overlap a property or another square before the fill pass resolves that. each plot is covered by a
// grid of nodes every `streetNodeSpacingUnits`, connected to their orthogonal neighbours (also
// `streetNodeSpacingUnits` apart, so a straight line between them is exact, not an approximation like
// a street's thinned curve) - this only gives the square its own internal mesh; bridgeWalkableGraphs
// below is what actually wires it into the street network.
export async function buildSquareGraph(database: DbContext, logger?: Logger): Promise<StreetGraph> {
	const adjacency = new Map<string, RailEdge[]>();
	const pixels = new Map<string, Point>();

	const addEdge = (from: string, to: string, cost: number) => {
		if (!adjacency.has(from)) {
			adjacency.set(from, []);
		}

		adjacency.get(from).push({ to, cost, kind: 'walk' });
	};

	const plotShapes = await fetchActiveSquareShapes(database);
	const spacing = TrafficConfiguration.streetNodeSpacingUnits;
	const hopCost = spacing / TrafficConfiguration.walkingSpeedUnitsPerSecond;

	let totalNodes = 0;

	for (let plotIndex = 0; plotIndex < plotShapes.length; plotIndex++) {
		if (plotIndex > 0 && plotIndex % yieldInterval == 0) {
			await setImmediate();
		}

		const shape = Point.unpack(plotShapes[plotIndex]);

		if (shape.length < 3) {
			continue;
		}

		const filled = Point.fill(shape);
		const bounds = Point.bounds(shape);

		const nodes = new Map<string, Point>();

		for (let x = Math.ceil(bounds.x.min / spacing) * spacing; x <= bounds.x.max; x += spacing) {
			for (let y = Math.ceil(bounds.y.min / spacing) * spacing; y <= bounds.y.max; y += spacing) {
				const point = new Point(x, y);
				const key = point.pack();

				if (filled.has(key)) {
					nodes.set(key, point);
					pixels.set(key, point);
				}
			}
		}

		for (let [key, point] of nodes) {
			const right = new Point(point.x + spacing, point.y).pack();
			const down = new Point(point.x, point.y + spacing).pack();

			if (nodes.has(right)) {
				addEdge(key, right, hopCost);
				addEdge(right, key, hopCost);
			}

			if (nodes.has(down)) {
				addEdge(key, down, hopCost);
				addEdge(down, key, hopCost);
			}
		}

		totalNodes += nodes.size;
	}

	logger?.log(`square graph: ${plotShapes.length} square plots, ${totalNodes} nodes`);

	return { adjacency, pixels };
}

// unions several walkable networks into one (adjacency concatenated per shared node, pixels merged) -
// used to combine the street network, the square network, and the bridge edges connecting them (see
// bridgeWalkableGraphs) into the single graph RouteFinder and mergeStreetGraph operate on
export function mergeWalkableGraphs(...graphs: StreetGraph[]): StreetGraph {
	const adjacency = new Map<string, RailEdge[]>();
	const pixels = new Map<string, Point>();

	for (let graph of graphs) {
		for (let [key, edges] of graph.adjacency) {
			if (!adjacency.has(key)) {
				adjacency.set(key, []);
			}

			adjacency.get(key).push(...edges);
		}

		for (let [key, point] of graph.pixels) {
			pixels.set(key, point);
		}
	}

	return { adjacency, pixels };
}

// connects every node of `network` to whichever nodes of `baseProximity`'s graph are within walking
// reach of it, both ways, at the same off-street pace as any other short hop onto (or off) the street
// network - without this, a network that doesn't share exact pixel coordinates with the streets (a
// square's grid is sampled independently of any street's path) would only ever be reachable by
// walking there directly, never usable as an actual shortcut between two streets
export function bridgeWalkableGraphs(baseProximity: StreetProximityIndex, network: StreetGraph): StreetGraph {
	const adjacency = new Map<string, RailEdge[]>();

	const addEdge = (from: string, to: string, cost: number) => {
		if (!adjacency.has(from)) {
			adjacency.set(from, []);
		}

		adjacency.get(from).push({ to, cost, kind: 'walk' });
	};

	for (let [key, point] of network.pixels) {
		for (let nearby of baseProximity.nearby(point)) {
			const cost = offStreetCost(nearby.distance);

			addEdge(key, nearby.key, cost);
			addEdge(nearby.key, key, cost);
		}
	}

	return { adjacency, pixels: new Map() };
}

export interface NearbyPixel {
	key: string;
	point: Point;
	distance: number;
}

export const offStreetCost = (distance: number) =>
	distance * TrafficConfiguration.offStreetWalkingSlowdownFactor / TrafficConfiguration.walkingSpeedUnitsPerSecond;

// finds every street node within walking reach (`maxOffStreetWalkDistanceUnits`) of an arbitrary
// point - how a trip actually gets onto (or off) the street network to cover ground at full walking
// speed instead of the slow off-street pace. walking further than this to reach a street is never
// worth it anyway once it's 25x slower, so the search doesn't need to be unbounded - a trip with no
// street in reach just walks the whole way off-street instead (see RouteFinder's direct edges, which
// are always available, at any distance).
//
// nodes are bucketed into a grid of `maxOffStreetWalkDistanceUnits`-sized cells, so a query only has
// to look at the 3x3 neighbourhood around the point's own cell (guaranteed to cover the full search
// radius) instead of every node on the map - a citywide street graph can easily have tens of
// thousands of nodes, and this is queried once per distinct home, workplace and station, so a linear
// scan here was the actual bottleneck once the street network itself got reasonably large. results
// are additionally cached per point, since the same homes, workplaces and stations are queried
// repeatedly across many movements.
export class StreetProximityIndex {
	private cellSize = TrafficConfiguration.maxOffStreetWalkDistanceUnits;
	private grid = new Map<string, { key: string, point: Point }[]>();
	private cache = new Map<string, NearbyPixel[]>();

	constructor(graph: StreetGraph) {
		for (let [key, point] of graph.pixels) {
			const cell = this.cellKey(point.x, point.y);

			if (!this.grid.has(cell)) {
				this.grid.set(cell, []);
			}

			this.grid.get(cell).push({ key, point });
		}
	}

	private cellKey(x: number, y: number) {
		return `${Math.floor(x / this.cellSize)},${Math.floor(y / this.cellSize)}`;
	}

	nearby(point: Point): NearbyPixel[] {
		const key = point.pack();

		if (this.cache.has(key)) {
			return this.cache.get(key);
		}

		const result: NearbyPixel[] = [];
		const cellX = Math.floor(point.x / this.cellSize);
		const cellY = Math.floor(point.y / this.cellSize);

		for (let offsetX = -1; offsetX <= 1; offsetX++) {
			for (let offsetY = -1; offsetY <= 1; offsetY++) {
				const cell = this.grid.get(`${cellX + offsetX},${cellY + offsetY}`);

				if (!cell) {
					continue;
				}

				for (let node of cell) {
					const distance = point.distance(node.point);

					if (distance <= this.cellSize) {
						result.push({ key: node.key, point: node.point, distance });
					}
				}
			}
		}

		this.cache.set(key, result);

		return result;
	}
}

export interface TravelGraph extends RailGraph {
	// every street node (see StreetGraph above), keyed the same way as in `adjacency` - lets the
	// route finder recognise a node as "on the street network" and look up where it actually is
	streetPixels: Map<string, Point>;
}

// merges the street network into the rail graph's adjacency, and wires every station's entry/exit
// into whichever street nodes are within walking reach of it - so a route can walk street-to-train
// and train-to-street at full speed, not just start or end a trip on the street network (a direct,
// always-available off-street walk to/from any station is still added per-movement in
// RouteFinder - this is purely the fast path for when a mapped street actually reaches the station).
export async function mergeStreetGraph(rail: RailGraph, street: StreetGraph, proximity: StreetProximityIndex, logger?: Logger): Promise<TravelGraph> {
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

	let stationsWithStreetAccess = 0;
	let stationIndex = 0;

	for (let station of rail.stationsById.values()) {
		if (stationIndex > 0 && stationIndex % yieldInterval == 0) {
			await setImmediate();
		}

		stationIndex++;

		const nearby = proximity.nearby(station.position);

		if (nearby.length) {
			stationsWithStreetAccess++;
		}

		for (let pixel of nearby) {
			const cost = offStreetCost(pixel.distance);

			addEdge(pixel.key, entryNode(station.id), cost);
			addEdge(exitNode(station.id), pixel.key, cost);
		}
	}

	logger?.log(`street graph merged: ${stationsWithStreetAccess}/${rail.stationsById.size} stations have a street within reach`);

	return { adjacency, stationsById: rail.stationsById, routeNamesById: rail.routeNamesById, streetPixels: street.pixels };
}
