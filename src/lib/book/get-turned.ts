/** How many leaves lie on the left when `page` is being read. */
export const getTurned = (page: number, spread: boolean): number =>
	spread ? Math.floor(page / 2) : page - 1;
