export const clampPage = (page: number, pageCount: number): number =>
	Math.min(Math.max(page, 1), Math.max(pageCount, 1));
