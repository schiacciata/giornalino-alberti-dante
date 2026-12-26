/** The two leaves on show and the ones a turn in either direction reveals. */
export const getLeafWindow = (
	turned: number,
	pageCount: number,
	spread: boolean
): number[] => {
	const leafCount = spread ? Math.ceil(pageCount / 2) : pageCount;

	return [turned - 2, turned - 1, turned, turned + 1].filter(
		(leaf) => leaf >= 0 && leaf < leafCount
	);
};
