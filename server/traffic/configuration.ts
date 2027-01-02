// Tunable constants for the traffic analysis. All times are in seconds, all distances are in the
// map's position units (the same units as a property's plot boundary shape). Change the numbers
// below to tune the model - nothing else in the analysis needs to change.
export const TrafficConfiguration = {
	// how fast a resident walks on a mapped street, or when not on a train
	walkingSpeedUnitsPerSecond: 1.1,

	// walking off a mapped street (eg. cutting across a plot to reach one) is this much slower per
	// unit distance than walking an actual street
	offStreetWalkingSlowdownFactor: 25,

	// how far (in map position units - 1 unit is roughly 1 meter, see walkingSpeedUnitsPerSecond)
	// origin/destination search for a street pixel to actually join the street network - not a limit
	// on off-street walking itself (that's always possible, see offStreetWalkingSlowdownFactor), just
	// how far out of the way a trip will look for a street worth using before giving up and walking
	// there directly at the slow off-street pace for the whole distance
	maxOffStreetWalkDistanceUnits: 30,

	// a street's drawn path is walked pixel by pixel (see street-graph.ts), but routing a node per
	// pixel doesn't scale - a single street can be thousands of pixels long, and every one of them
	// becomes a node the router has to consider. instead, only every Nth pixel along a street (plus
	// every actual intersection with another street, so crossings still connect) becomes a routable
	// node, with a straight line assumed to approximate the street's curve between two of them
	streetNodeSpacingUnits: 10,

	// upper-bound train speed used only as the A* heuristic in route-finder.ts, calculated from the
	// fastest train route class before the analysis starts routing anything (see traffic/index.ts)
	heuristicTrainSpeedUnitsPerSecond: null,

	// extra time penalty for switching from one train service to another at a station
	transferTimeSeconds: 180,

	// one-way trips per week between home and work, in each direction (5 = commuting 5 days a week)
	workTripsPerWeek: 5,

	// one-way trips per week between home and a friend's home, in each direction, per active friendship
	friendVisitTripsPerWeek: 0.5,

	// graphviz points per map position unit, used only for the suggested node placement in
	// traffic.dot - map distances are far larger than a comfortable node layout, so this shrinks
	// them down while keeping stations in the same relative geographic arrangement
	graphvizPositionScale: 50,

	// diameter of the home/office overlay dots in traffic.dot, in map position units - scaled into
	// graphviz inches by graphvizPositionScale the same way node positions are, so the dots stay in
	// proportion to the station layout if that scale changes
	graphvizHomeNodeDiameter: 0.01,
	graphvizOfficeNodeDiameter: 0.01
};
