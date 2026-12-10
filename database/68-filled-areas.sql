-- persists the output of the street/square/water-body filler (see server/map/fill) as a history per
-- item, instead of the old in-memory-only, recomputed-every-5-minutes result. each entry is a new
-- version of one street/square/water body's filled area (like street_route is a new version of one
-- street's path) - old versions are kept for history, never deleted. `active_fill_id` on the source
-- entity points at its current version, so rendering never has to look up "the latest one".
--
-- `filled_*_plot` rows carry both the exact `shape` (for reconstructing the fill) and its rectangular
-- area (`minimum_x`/`maximum_x`/`minimum_y`/`maximum_y`) so a tile request can filter by area directly
-- in postgres instead of parsing every shape.

CREATE TABLE filled_square (
	id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
	created TIMESTAMP,

	square_id UUID CONSTRAINT square__fills REFERENCES square (id)
);

CREATE TABLE filled_square_plot (
	id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

	shape TEXT,

	minimum_x REAL,
	minimum_y REAL,
	maximum_x REAL,
	maximum_y REAL,

	filled_square_id UUID CONSTRAINT filled_square__plots REFERENCES filled_square (id)
);

CREATE INDEX idx_filled_square_plot_area ON filled_square_plot (minimum_x, maximum_x, minimum_y, maximum_y);

ALTER TABLE square ADD active_fill_id UUID CONSTRAINT active_fill__ REFERENCES filled_square (id);

CREATE TABLE filled_street (
	id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
	created TIMESTAMP,

	street_id UUID CONSTRAINT street__fills REFERENCES street (id)
);

CREATE TABLE filled_street_plot (
	id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

	shape TEXT,

	minimum_x REAL,
	minimum_y REAL,
	maximum_x REAL,
	maximum_y REAL,

	filled_street_id UUID CONSTRAINT filled_street__plots REFERENCES filled_street (id)
);

CREATE INDEX idx_filled_street_plot_area ON filled_street_plot (minimum_x, maximum_x, minimum_y, maximum_y);

ALTER TABLE street ADD active_fill_id UUID CONSTRAINT active_fill__ REFERENCES filled_street (id);

-- `setWidth` changes `street.size` without creating a new `street_route` version, so it needs its own
-- change marker for the filler to notice the street is dirty
ALTER TABLE street ADD updated TIMESTAMP;

CREATE TABLE filled_water_body (
	id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
	created TIMESTAMP,

	water_body_id UUID CONSTRAINT water_body__fills REFERENCES water_body (id)
);

CREATE TABLE filled_water_body_plot (
	id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

	shape TEXT,

	minimum_x REAL,
	minimum_y REAL,
	maximum_x REAL,
	maximum_y REAL,

	filled_water_body_id UUID CONSTRAINT filled_water_body__plots REFERENCES filled_water_body (id)
);

CREATE INDEX idx_filled_water_body_plot_area ON filled_water_body_plot (minimum_x, maximum_x, minimum_y, maximum_y);

ALTER TABLE water_body ADD active_fill_id UUID CONSTRAINT active_fill__ REFERENCES filled_water_body (id);
