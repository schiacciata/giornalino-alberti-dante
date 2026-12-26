const FAR_ENOUGH = 0.25;
const FLICK_MS = 300;
const FLICK_PROGRESS = 0.05;

/** Whether a released drag completes the turn or falls back. */
export const shouldTurn = (progress: number, duration: number): boolean =>
	progress > FAR_ENOUGH || (duration < FLICK_MS && progress > FLICK_PROGRESS);
