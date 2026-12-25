const MAX_PAGE_WIDTH = 800;

export const getPageWidth = (containerWidth: number): number =>
	Math.min(Math.floor(containerWidth), MAX_PAGE_WIDTH);
