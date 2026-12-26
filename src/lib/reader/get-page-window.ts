/**
 * The pages kept rendered around the current one, last page first. Painted in
 * this order, a turned leaf lies above the current one and the next one below.
 */
export const getPageWindow = (page: number, pageCount: number): number[] =>
	[page + 1, page, page - 1].filter(
		(candidate) => candidate >= 1 && candidate <= pageCount
	);
