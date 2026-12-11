import { Point, PackedPoint } from "./point";

function buildObstacle(chamfer: number): Map<PackedPoint, true> {
	const blocked = new Map<PackedPoint, true>();
	for (let x = -40; x <= -10; x++) {
		for (let y = -40; y <= -10; y++) {
			const cornerDistance = (x - -10) + (y - -10);
			if (cornerDistance > -chamfer) continue;
			blocked.set(new Point(x, y).pack(), true);
		}
	}
	return blocked;
}

const blocked = buildObstacle(6);

// print just the corner region
for (let y = -20; y <= -9; y++) {
	let row = '';
	for (let x = -20; x <= -9; x++) {
		row += blocked.has(new Point(x, y).pack()) ? 'X' : '.';
	}
	console.log(row);
}

// now check every open cell adjacent to the obstacle for "pocket" geometry: how many of its 4
// orthogonal neighbors are blocked, and whether it's reachable only diagonally
for (let x = -20; x <= -9; x++) {
	for (let y = -20; y <= -9; y++) {
		const p = new Point(x, y);
		if (blocked.has(p.pack())) continue;
		const ortho = [p.copy(1,0), p.copy(-1,0), p.copy(0,1), p.copy(0,-1)];
		const orthoBlockedCount = ortho.filter(n => blocked.has(n.pack())).length;
		if (orthoBlockedCount >= 2) {
			console.log(`pocket candidate (${x},${y}): orthoBlocked=${orthoBlockedCount}`);
		}
	}
}
