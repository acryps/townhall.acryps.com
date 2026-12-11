import { Point, PackedPoint } from "./point";
import { calculateDanwinstonShapePath } from "./line";

// a SMALL 45-degree chamfer cut right at one corner of an otherwise square obstacle (like a
// square abutting a diagonal street in-game) - the key difference from the last attempt: the
// chamfer is small, so the obstacle boundary has actual straight edges on *both* sides of it,
// meeting the chamfer at two sharp (reflex, from the free side) corners. that's where a notch
// cell surrounded orthogonally by the obstacle on two sides, open only diagonally, could appear.

const steps = [
	{ dx: 1, dy: 0 }, { dx: -1, dy: 0 },
	{ dx: 0, dy: 1 }, { dx: 0, dy: -1 },
	{ dx: 1, dy: 1 }, { dx: 1, dy: -1 },
	{ dx: -1, dy: 1 }, { dx: -1, dy: -1 }
];

class MinHeap<T> {
	private items: T[] = [];
	constructor(private isLess: (a: T, b: T) => number) {}
	get size() { return this.items.length; }
	push(item: T) {
		this.items.push(item);
		let index = this.items.length - 1;
		while (index > 0) {
			const parent = (index - 1) >> 1;
			if (this.isLess(this.items[index], this.items[parent]) >= 0) break;
			[this.items[index], this.items[parent]] = [this.items[parent], this.items[index]];
			index = parent;
		}
	}
	pop(): T {
		const top = this.items[0];
		const last = this.items.pop();
		if (this.items.length) {
			this.items[0] = last;
			let index = 0;
			while (true) {
				const left = index * 2 + 1, right = index * 2 + 2;
				let smallest = index;
				if (left < this.items.length && this.isLess(this.items[left], this.items[smallest]) < 0) smallest = left;
				if (right < this.items.length && this.isLess(this.items[right], this.items[smallest]) < 0) smallest = right;
				if (smallest === index) break;
				[this.items[index], this.items[smallest]] = [this.items[smallest], this.items[index]];
				index = smallest;
			}
		}
		return top;
	}
}

function expandFromRoute(seeds: Point[], radius: number, blocked: Map<PackedPoint, true>): Map<PackedPoint, Point> {
	const distance = new Map<PackedPoint, number>();
	const claimed = new Map<PackedPoint, Point>();
	const heap = new MinHeap<{ point: Point, distance: number }>((a, b) => a.distance - b.distance);

	for (let seed of seeds) {
		const packed = seed.pack();
		if (blocked.has(packed) || distance.has(packed)) continue;
		distance.set(packed, 0);
		heap.push({ point: seed, distance: 0 });
	}

	while (heap.size) {
		const current = heap.pop();
		const packed = current.point.pack();
		if (current.distance > distance.get(packed)) continue;
		claimed.set(packed, current.point);

		for (let step of steps) {
			const next = current.point.copy(step.dx, step.dy);
			const nextPacked = next.pack();
			if (blocked.has(nextPacked)) continue;

			if (step.dx !== 0 && step.dy !== 0) {
				const flankA = current.point.copy(step.dx, 0).pack();
				const flankB = current.point.copy(0, step.dy).pack();
				if (blocked.has(flankA) && blocked.has(flankB)) continue;
			}

			const nextDistance = current.distance + 1;
			if (nextDistance > radius) continue;
			if (!distance.has(nextPacked) || nextDistance < distance.get(nextPacked)) {
				distance.set(nextPacked, nextDistance);
				heap.push({ point: next, distance: nextDistance });
			}
		}
	}
	return claimed;
}

// square obstacle: x in [-40,-10], y in [-40,-10], small chamfer of size 6 cut off the
// bottom-right corner near (-10,-10)
function buildObstacle(chamfer: number): Map<PackedPoint, true> {
	const blocked = new Map<PackedPoint, true>();
	for (let x = -40; x <= -10; x++) {
		for (let y = -40; y <= -10; y++) {
			const cornerDistance = (x - -10) + (y - -10); // 0 at corner, negative away from it
			if (cornerDistance > -chamfer) continue; // chamfer cut
			blocked.set(new Point(x, y).pack(), true);
		}
	}
	return blocked;
}

const blocked = buildObstacle(6);

// route: diagonal arm approaching the chamfer corner, then straight arm continuing past it,
// offset 2 pixels clear of the obstacle at all times (half-width of the street)
const route: Point[] = [];
for (let t = 20; t >= 0; t--) route.push(new Point(-10 - t, -8 - t + t)); // placeholder, replaced below

route.length = 0;
// diagonal arm: follows the chamfer line direction (slope -1), offset 2 above/right of it
for (let t = 20; t >= 1; t--) route.push(new Point(-10 - t + 2, -10 - t + 2 + 6)); // parallel to chamfer, offset
// straight arm: continues horizontally from the corner area
for (let t = 0; t <= 20; t++) route.push(new Point(-8 + t, -8));

const path = calculateDanwinstonShapePath(route, false);
const radius = 6.5;

const claimed = expandFromRoute(path, radius, blocked);
console.log(`claimed size: ${claimed.size}`);

const minX = -30, maxX = 5, minY = -25, maxY = 5;
function printGrid(title: string, test: (packed: PackedPoint) => string) {
	console.log(`--- ${title} ---`);
	for (let y = minY; y <= maxY; y++) {
		let row = '';
		for (let x = minX; x <= maxX; x++) row += test(new Point(x, y).pack());
		console.log(row);
	}
}

printGrid('raw claim (X=obstacle, .=claimed, space=neither)', packed => blocked.has(packed) ? 'X' : claimed.has(packed) ? '.' : ' ');

// check specifically for "surrounded orthogonally by obstacle, open only diagonally" cells that
// are NOT claimed despite being within radius of some claimed neighbor
let anomalies = 0;
for (let x = minX; x <= maxX; x++) {
	for (let y = minY; y <= maxY; y++) {
		const p = new Point(x, y);
		const packed = p.pack();
		if (blocked.has(packed) || claimed.has(packed)) continue;

		const orthoBlocked = [p.copy(1,0), p.copy(-1,0), p.copy(0,1), p.copy(0,-1)]
			.filter(n => blocked.has(n.pack())).length;
		const diagClaimed = [p.copy(1,1), p.copy(1,-1), p.copy(-1,1), p.copy(-1,-1)]
			.filter(n => claimed.has(n.pack())).length;

		if (orthoBlocked >= 2 && diagClaimed >= 1) {
			console.log(`anomaly at (${x},${y}): orthoBlocked=${orthoBlocked} diagClaimed=${diagClaimed}`);
			anomalies++;
		}
	}
}
console.log(`anomalies: ${anomalies}`);
