import type { LeafPages } from "./leaf-pages";

export const getLeafPages = (
	leaf: number,
	pageCount: number,
	spread: boolean
): LeafPages => {
	if (!spread) {
		return { front: leaf + 1, back: undefined };
	}

	const back = leaf * 2 + 2;

	return { front: leaf * 2 + 1, back: back <= pageCount ? back : undefined };
};
