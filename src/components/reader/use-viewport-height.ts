import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
	window.addEventListener("resize", onChange);

	return () => {
		window.removeEventListener("resize", onChange);
	};
};

export const useViewportHeight = () =>
	useSyncExternalStore(
		subscribe,
		() => window.innerHeight,
		() => 0
	);
