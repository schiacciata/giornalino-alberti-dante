import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
	window.visualViewport?.addEventListener("resize", onChange);

	return () => {
		window.visualViewport?.removeEventListener("resize", onChange);
	};
};

/** Pinched in: dragging should then move around the page, not turn it. */
export const useIsZoomed = () =>
	useSyncExternalStore(
		subscribe,
		() => (window.visualViewport?.scale ?? 1) > 1.01,
		() => false
	);
