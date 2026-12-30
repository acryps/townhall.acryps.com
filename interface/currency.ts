export const convertToCurrency = (price: number, decimals = 2) => {
	if (price === null || isNaN(price)) {
		return `?E`;
	}

	const decimal = price - Math.floor(price);
	const integer = Math.floor(price);

	return `${integer.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "'")}.${decimal.toFixed(decimals).substring(2)} E`;
}

// number of decimals needed so the integer + decimal digits add up to roughly 6 digits
// (eg. 1.23456, 12.3456, 123.456, 1234.56), which keeps low-value commodity prices (below 1 unit) precise
export const pricePrecision = (price: number) => {
	if (price === null || isNaN(price)) {
		return 2;
	}

	const integerDigits = Math.floor(Math.abs(price)).toString().length;

	return Math.max(0, 6 - integerDigits);
}

export const convertToPreciseCurrency = (price: number) => convertToCurrency(price, pricePrecision(price));

// splits a precise currency string into the integer + first two decimals (main) and the remaining decimals (precise),
// so callers can render the trailing precision in a de-emphasized style
export const splitPreciseCurrency = (price: number) => {
	if (price === null || isNaN(price)) {
		return { main: '?E', precise: '' };
	}

	const decimal = (price - Math.floor(price)).toFixed(pricePrecision(price)).substring(2);
	const integer = Math.floor(price).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "'");

	return {
		main: `${integer}.${decimal.substring(0, 2).padEnd(2, '0')}`,
		precise: decimal.substring(2)
	};
}
