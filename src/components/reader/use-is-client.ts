import { useSyncExternalStore } from "react";

const subscribe = () => () => {
	// The environment never changes after the first load.
};

/** `false` during prerender and hydration, `true` afterwards. */
export const useIsClient = (): boolean =>
	useSyncExternalStore(
		subscribe,
		() => true,
		() => false
	);
