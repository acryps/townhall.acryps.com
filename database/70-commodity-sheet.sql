-- backs /market/sheet: one row per commodity with its latest price and the
-- % change against a rating at least a real-world day older, mirrors commodity_symbol_ticker
-- but covers every commodity, not just ones with a ticker symbol
CREATE VIEW commodity_sheet AS
WITH rated AS (
	SELECT
		commodity_rating.commodity_id,
		commodity_rating.price,
		market_cycle.opened,
		ROW_NUMBER() OVER (
			PARTITION BY commodity_rating.commodity_id
			ORDER BY market_cycle.opened DESC
		) AS rank
	FROM commodity_rating
	INNER JOIN market_cycle ON market_cycle.id = commodity_rating.cycle_id
	WHERE commodity_rating.price IS NOT NULL
),
last_rating AS (
	SELECT commodity_id, price, opened
	FROM rated
	WHERE rank = 1
),
previous_rating AS (
	SELECT DISTINCT ON (rated.commodity_id)
		rated.commodity_id,
		rated.price
	FROM rated
	INNER JOIN last_rating ON last_rating.commodity_id = rated.commodity_id
	WHERE rated.opened <= last_rating.opened - INTERVAL '1 day'
	ORDER BY rated.commodity_id, rated.opened DESC
)
SELECT
	commodity.id AS commodity_id,
	commodity.tag AS tag,
	commodity.name AS name,
	commodity_trading_unit.base_unit AS unit,
	last_rating.price AS price,
	CASE
		WHEN previous_rating.price IS NULL OR previous_rating.price = 0 THEN NULL
		ELSE (last_rating.price - previous_rating.price) / previous_rating.price * 100
	END AS change
FROM commodity
	LEFT JOIN commodity_trading_unit ON commodity_trading_unit.id = commodity.trading_unit_id
	LEFT JOIN last_rating ON last_rating.commodity_id = commodity.id
	LEFT JOIN previous_rating ON previous_rating.commodity_id = commodity.id;
