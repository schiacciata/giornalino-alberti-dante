/** The first page on show once `turned` leaves lie on the left. */
export const getPageOfTurned = (turned: number, spread: boolean): number =>
	spread ? Math.max(1, turned * 2) : turned + 1;
