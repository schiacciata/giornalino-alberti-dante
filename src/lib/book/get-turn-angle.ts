/** The rotation of a leaf dragged `progress` (0 to 1) of the way over. */
export const getTurnAngle = (step: number, progress: number): number =>
	step > 0 ? -180 * progress : -180 * (1 - progress);
