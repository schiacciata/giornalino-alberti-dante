import { getLeafPages } from "./get-leaf-pages";

/** The pages a reader can see: one, or two facing ones. */
export const getShownPages = (
	turned: number,
	pageCount: number,
	spread: boolean
): number[] => {
	const right =
		!spread || turned * 2 < pageCount
			? getLeafPages(turned, pageCount, spread).front
			: undefined;

	const left = spread && turned > 0 ? turned * 2 : undefined;

	return [left, right].filter((page) => page !== undefined);
};
