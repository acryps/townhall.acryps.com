import { calcualteDanwinstonLine, calculateDanwinstonShapePath } from "./line";
import { Shape } from "./shape";

export type PackedPoint = string;
export type PackedPointArray = string;

export type BoundingBox = {
	x: { min: number, max: number },
	y: { min: number, max: number },

	width: number,
	height: number
};

export class Point {
	constructor(
		public x: number,
		public y: number
	) {}

	toString() {
		return `(${this.x}, ${this.y})`;
	}

	toContextString() {
		return `X${this.x}/Y${this.y}`;
	}

	copy(x = 0, y = 0) {
		return new Point(this.x + x, this.y + y);
	}

	floor() {
		return new Point(
			Math.floor(this.x),
			Math.floor(this.y)
		);
	}

	distance(peer: Point) {
		return Math.hypot(this.x - peer.x, this.y - peer.y);
	}

	pack(): PackedPoint {
		return `${this.x},${this.y}`;
	}

	add(peer: Point) {
		return new Point(this.x + peer.x, this.y + peer.y);
	}

	subtract(peer: Point) {
		return new Point(this.x - peer.x, this.y - peer.y);
	}

	scale(factor: number) {
		return new Point(this.x * factor, this.y * factor);
	}

	static unpack(source: PackedPointArray) {
		if (!source) {
			return [];
		}

		return source.split(";").map(source => new Point(+source.split(",")[0], +source.split(",")[1]))
	}

	static unpackSingle(source: PackedPoint) {
		return this.unpack(source)[0];
	}

	static pack(points: Point[]): PackedPointArray {
		return points.map(point => point.pack()).join(";");
	}

	static sum(points: Point[]) {
		const sum = new Point(0, 0);

		for (let point of points) {
			sum.x += point.x;
			sum.y += point.y;
		}

		return sum;
	}

	static average(points: Point[]) {
		return this.sum(points).scale(1 / points.length);
	}

	static bounding(points: Point[], offset = 0) {
		const box = this.bounds(points, offset);

		return [
			new Point(box.x.min, box.y.min),
			new Point(box.x.max, box.y.min),
			new Point(box.x.max, box.y.max),
			new Point(box.x.min, box.y.max)
		];
	}

	static bounds(points: Point[], offset = 0): BoundingBox {
		let minX = Infinity;
		let maxX = -Infinity;
		let minY = Infinity;
		let maxY = -Infinity;

		for (let point of points) {
			if (point.x < minX) minX = point.x;
			if (point.x > maxX) maxX = point.x;
			if (point.y < minY) minY = point.y;
			if (point.y > maxY) maxY = point.y;
		}

		minX -= offset;
		maxX += offset;
		minY -= offset;
		maxY += offset;

		return {
			x: { min: minX, max: maxX },
			y: { min: minY, max: maxY },
			width: maxX - minX,
			height: maxY - minY
		};
	}

	static contains(boundary: Point[], target: Point) {
		const bounds = this.bounds(boundary);

		if (bounds.x.min > target.x || bounds.x.max < target.x) {
			return false;
		}

		if (bounds.y.min > target.y || bounds.y.max < target.y) {
			return false;
		}

		return Point.fill(boundary).has(target.pack());
	}

	static size(points: Point[]) {
		return {
			width: Math.max(...points.map(point => point.x)) - Math.min(...points.map(point => point.x)),
			height: Math.max(...points.map(point => point.y)) - Math.min(...points.map(point => point.y)),

			get max() {
				return Math.max(this.width, this.height);
			}
		}
	}

	static area(points: Point[]) {
		return this.fill(points).size;
	}

	static center(points: Point[]) {
		const minX = Math.min(...points.map(point => point.x));
		const maxX = Math.max(...points.map(point => point.x));

		const minY = Math.min(...points.map(point => point.y));
		const maxY = Math.max(...points.map(point => point.y));

		return new Point(minX + (maxX - minX) * 0.5, minY + (maxY - minY) * 0.5);
	}

	static topLeft(points: Point[]) {
		return [...points].sort((a, b) => (a.x + a.y) - (b.x + b.y))[0];
	}

	static bottomRight(points: Point[]) {
		return [...points].sort((a, b) => (a.x + a.y) - (b.x + b.y)).pop();
	}

	static touches(topLeft: Point, size: number | Point, shape: Point[]) {
		const bounds = this.bounds(shape);

		const sizeX = typeof size == 'number' ? size : size.x;
		const sizeY = typeof size == 'number' ? size : size.y;

		const horizontalOverlap = topLeft.x <= bounds.x.max && topLeft.x + sizeX >= bounds.x.min;
		const verticalOverlap = topLeft.y <= bounds.y.max && topLeft.y + sizeY >= bounds.y.min;

		return horizontalOverlap && verticalOverlap;
	}

	static midsect(points: Point[], close: boolean) {
		if (points.length < 2) {
			return [];
		}

		const midsection = [];

		const minX = Math.min(...points.map(point => point.x));
		const maxX = Math.max(...points.map(point => point.x));

		const minY = Math.min(...points.map(point => point.y));
		const maxY = Math.max(...points.map(point => point.y));

		const width = maxX - minX + 1;
		const height = maxY - minY + 1;

		const canvas = document.createElement('canvas');
		canvas.width = width;
		canvas.height = height;

		const ctx = canvas.getContext('2d');
		ctx.moveTo(points[0].x - minX + 0.5, points[0].y - minY + 0.5);

		for (let point of points.slice(1)) {
			ctx.lineTo(point.x - minX + 0.5, point.y - minY + 0.5);
		}

		if (close) {
			ctx.closePath();
		}

		ctx.stroke();

		const data = ctx.getImageData(0, 0, width, height).data;

		for (let x = 0; x < width; x++) {
			for (let y = 0; y < height; y++) {
				if (data[(x + y * width) * 4 + 3] > 0x2f) {
					midsection.push(new Point(minX + x, minY + y));
				}
			}
		}

		return midsection;
	}

	static subtract(target: Point[], ...clips: Point[][]) {
		const pool = this.fill(target);

		for (let clip of clips) {
			for (let [packed, point] of this.fill(clip)) {
				pool.delete(packed);
			}
		}

		return this.outline(pool);
	}

	static plot(points: Point[], highlight?: Point) {
		const bounds = this.bounds(points);
		console.group('PLOT');

		for (let y = bounds.y.min; y <= bounds.y.max; y++) {
			let line = '';

			for (let x = bounds.x.min; x <= bounds.x.max; x++) {
				if (x == highlight?.x && y == highlight?.y) {
					line += '!';
				} else if (points.some(point => point.x == x && point.y == y)) {
					line += '#';
				} else {
					line += '.';
				}
			}

			console.log(line);
		}

		console.groupEnd();
	}

	static nextEdgePoint(point: Point, matrix: Map<string, Point>, visited: string[]) {
		let inside = false;

		for (let y = -1; y <= 1; y++) {
			for (let x = -1; x <= 1; x++) {
				if (x != point.x && y != point.y) {
					const cursor = new Point(point.x + x, point.y + y);
					const packed = cursor.pack();

					if (matrix.get(packed)) {
						inside = true;
					} else {
						if (inside && !visited.includes(packed)) {
							return cursor;
						}
					}
				}
			}
		}
	}

	static merge(...shapes: Map<string, Point>[]) {
		const merged = new Map<string, Point>();

		for (let shape of shapes) {
			for (let [key, point] of shape) {
				if (!merged.has(key)) {
					merged.set(key, point);
				}
			}
		}

		return merged;
	}

	// clockwise, starting at north - index i and (i+4)%8 are always opposite directions
	private static readonly outlineDirections: Point[] = [
		new Point(0, -1), new Point(1, -1), new Point(1, 0), new Point(1, 1),
		new Point(0, 1), new Point(-1, 1), new Point(-1, 0), new Point(-1, -1)
	];

	private static topmostLeftmost(points: Iterable<Point>): Point {
		let best: Point = null;

		for (let point of points) {
			if (!best || point.y < best.y || (point.y === best.y && point.x < best.x)) {
				best = point;
			}
		}

		return best;
	}

	// Moore-neighbor boundary trace of one connected pixel blob, starting at `start` (must be the
	// topmost-then-leftmost pixel of the blob - nothing is ever above or to its left, which is what
	// guarantees it's on the boundary and gives a safe initial search direction). walks clockwise,
	// always resuming the search one step past wherever it just arrived from - that's what makes it
	// hug concave corners and thin one-pixel spurs correctly instead of cutting them off, unlike the
	// previous implementation here (which used a direction table with triplicated entries and always
	// "turned back slightly" by a fixed offset, so it only ever traced some shapes correctly by chance)
	private static traceBoundary(filled: Map<string, Point>, start: Point): Point[] {
		const boundary: Point[] = [start];

		if (filled.size === 1) {
			return boundary;
		}

		let current = start;
		// `start` is topmost-then-leftmost, so west (and everywhere further up/left) is background -
		// that's where we treat ourselves as having "arrived from"
		let entryDirection = 6;

		const limit = filled.size * 8 + 8;

		for (let step = 0; step < limit; step++) {
			let found = false;

			for (let i = 1; i <= 8; i++) {
				const directionIndex = (entryDirection + i) % 8;
				const neighbor = current.add(this.outlineDirections[directionIndex]);

				if (filled.has(neighbor.pack())) {
					current = neighbor;
					// next search resumes just past the direction pointing back to where we came from
					entryDirection = (directionIndex + 4) % 8;
					found = true;

					break;
				}
			}

			if (!found || current.pack() === start.pack()) {
				break;
			}

			boundary.push(current);
		}

		return boundary;
	}

	// drops boundary points that lie exactly on the straight or diagonal run between their neighbors -
	// `calcualteDanwinstonLine` reconstructs every pixel of that run from just the two endpoints, so
	// this only reduces the point count, it never changes the shape `Point.fill` reconstructs from it
	private static simplifyOutline(points: Point[]) {
		if (points.length < 3) {
			return points;
		}

		const simplified: Point[] = [points[0]];

		for (let i = 1; i < points.length; i++) {
			const previous = simplified[simplified.length - 1];
			const current = points[i];
			const next = points[(i + 1) % points.length];

			const incoming = new Point(Math.sign(current.x - previous.x), Math.sign(current.y - previous.y));
			const outgoing = new Point(Math.sign(next.x - current.x), Math.sign(next.y - current.y));

			if (incoming.x === outgoing.x && incoming.y === outgoing.y) {
				continue;
			}

			simplified.push(current);
		}

		return simplified;
	}

	// traces just the outer boundary - if `filled` has an enclosed hole (eg. a small obstacle sitting
	// entirely inside a wide street's claimed area), this silently overfills it, because there's no
	// way to represent a hole in a single polygon here (see `outlineShapes` for why, and for the
	// version that handles it correctly). fine for callers that only ever deal with simple shapes;
	// anything that needs an exact round-trip on arbitrary input should use `outlineShapes` instead
	static outline(filled: Map<string, Point>): Point[] {
		if (!filled.size) {
			return [];
		}

		return this.simplifyOutline(this.traceBoundary(filled, this.topmostLeftmost(filled.values())));
	}

	// like `outline`, but returns one or more hole-free polygons whose union exactly reproduces
	// `filled`, even when it has enclosed holes - the one case `outline` can't represent.
	//
	// `Point.fill`'s own "make sure the outline is correct" step unconditionally Bresenham-walks every
	// edge of whatever polygon it's given and re-adds every pixel that line touches - that's what
	// makes a single boundary trace robust against the scanline's own row-skipping elsewhere, but it
	// also means a hole can never be excluded by bridging it into the outer polygon: any edge that
	// reaches into the hole to trace its boundary drags the hole's pixels straight back in. cutting
	// the region apart at one of the hole's own columns removes the enclosure instead of trying to
	// route around it - each half is traced (and, if it still has a hole of its own, cut again)
	// independently, so what used to be "the other half" now reads as plain exterior from either
	// side, and the hole has nothing left to be enclosed by. every original pixel still ends up in
	// exactly one output shape; nothing is gained or lost, just arranged into more than one polygon
	static outlineShapes(filled: Map<string, Point>): Point[][] {
		if (!filled.size) {
			return [];
		}

		const polygon = this.traceBoundary(filled, this.topmostLeftmost(filled.values()));
		const refilled = this.fill(polygon);

		let holeX: number = null;

		for (let [packed, point] of refilled) {
			if (!filled.has(packed)) {
				holeX = point.x;
				break;
			}
		}

		if (holeX === null) {
			return [this.simplifyOutline(polygon)];
		}

		const left = new Map<string, Point>();
		const right = new Map<string, Point>();

		for (let [packed, point] of filled) {
			(point.x < holeX ? left : right).set(packed, point);
		}

		const shapes: Point[][] = [];

		for (let half of [left, right]) {
			for (let component of this.groupShapes(half)) {
				shapes.push(...this.outlineShapes(component));
			}
		}

		return shapes;
	}

	static fill(shape: Point[]) {
		const pixels = new Map<PackedPoint, Point>();

		// shapes this thin have no enclosed area to scanline-fill - rasterize them as a line
		// instead, so single-pixel-wide shapes (even angled ones) still produce blocking pixels
		if (shape.length < 3) {
			for (let point of calculateDanwinstonShapePath(shape)) {
				pixels.set(point.pack(), point);
			}

			return pixels;
		}

		const bounds = Point.bounds(shape);

		for (let y = bounds.y.min; y <= bounds.y.max; y++) {
			const intersections: number[] = [];

			for (let i = 0; i < shape.length; i++) {
				const current = shape[i];
				const next = shape[(i + 1) % shape.length];

				if (current.y === next.y) continue; // Ignore horizontal edges

				const [top, bottom] = current.y < next.y ? [current, next] : [next, current];
				if (y < top.y || y >= bottom.y) continue;

				const dx = next.x - current.x;
				const dy = next.y - current.y;
				const t = (y - current.y) / dy;
				const x = current.x + t * dx;

				intersections.push(x);
			}

			intersections.sort((a, b) => a - b);

			for (let i = 0; i < intersections.length; i += 2) {
				const xStart = Math.ceil(intersections[i]);
				const xEnd = Math.floor(intersections[i + 1]);

				for (let x = xStart; x <= xEnd; x++) {
					const point = new Point(x, y);

					pixels.set(point.pack(), point);
				}
			}
		}

		// make sure outline is correct
		for (let point of calculateDanwinstonShapePath(shape)) {
			pixels.set(point.pack(), point);
		}

		return pixels;
	}

	static groupShapes(filled: Map<string, Point>) {
		const visited = new Set<string>();
		const shapes: Map<string, Point>[] = [];

		for (const [key, point] of filled) {
			if (visited.has(key)) {
				continue;
			}

			const shape = new Map<string, Point>();
			const queue: Point[] = [point];

			while (queue.length > 0) {
				const current = queue.pop()!;
				const currentKey = current.pack();

				if (visited.has(currentKey)) {
					continue;
				}

				visited.add(currentKey);
				shape.set(currentKey, current);

				for (const neighbor of this.getNeighbors(filled, current)) {
					if (!visited.has(neighbor.pack())) {
						queue.push(neighbor);
					}
				}
			}

			shapes.push(shape);
		}

		return shapes;
	}

	static getNeighbors(filled: Map<string, Point>, center: Point) {
		return [
			filled.get(center.copy(1, 0).pack()),
			filled.get(center.copy(-1, 0).pack()),
			filled.get(center.copy(0, 1).pack()),
			filled.get(center.copy(0, -1).pack())
		].filter(point => point);
	}

	static searchMap(size: number) {
		const points: Point[] = [];
		const field = Math.ceil(size / 2);

		for (let x = -field; x <= field; x++) {
			for (let y = -field; y <= field; y++) {
				points.push(new Point(x, y));
			}
		}

		const center = new Point(0, 0);
		return points.sort((a, b) => center.distance(a) - center.distance(b));
	}
}
