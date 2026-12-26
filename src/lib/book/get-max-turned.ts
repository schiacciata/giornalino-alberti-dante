/**
 * A leaf is a sheet of the book: two pages when open flat, one on narrow
 * screens. This is how many of them can be turned.
 */
export const getMaxTurned = (pageCount: number, spread: boolean): number =>
	Math.max(0, spread ? Math.floor(pageCount / 2) : pageCount - 1);
