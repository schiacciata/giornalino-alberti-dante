/** `undefined` when the server does not report the size of the file. */
export const getLoadPercent = (
	loaded: number,
	total: number
): number | undefined =>
	total > 0 ? Math.min(Math.round((loaded / total) * 100), 100) : undefined;
