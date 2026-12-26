const MIN_SWIPE_DISTANCE = 50;

/** Dragging the page to the left turns forward, to the right turns back. */
export const getSwipeStep = (deltaX: number, deltaY: number): -1 | 0 | 1 => {
	const distance = Math.abs(deltaX);

	if (distance < MIN_SWIPE_DISTANCE || distance <= Math.abs(deltaY)) {
		return 0;
	}

	return deltaX < 0 ? 1 : -1;
};
