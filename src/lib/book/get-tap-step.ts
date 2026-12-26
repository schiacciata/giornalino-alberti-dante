/** A click turns towards the side of the book it lands on. */
export const getTapStep = (position: number, spread: boolean): -1 | 1 =>
	// With a single page, going forward is by far the commonest.
	position < (spread ? 0.5 : 0.3) ? -1 : 1;
