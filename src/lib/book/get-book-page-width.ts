const MIN_HEIGHT = 420;

/** Header, controls and breathing room around the book. */
const CHROME_HEIGHT = 250;

/** As wide as fits, while keeping a whole page on screen. */
export const getBookPageWidth = ({
	containerWidth,
	viewportHeight,
	ratio,
	spread,
}: {
	containerWidth: number;
	viewportHeight: number;
	ratio: number;
	spread: boolean;
}): number => {
	const columns = spread ? 2 : 1;
	const height = Math.max(MIN_HEIGHT, viewportHeight - CHROME_HEIGHT);

	return Math.floor(Math.min(containerWidth / columns, height * ratio));
};
