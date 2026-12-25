import { useSyncExternalStore } from "react";

const SCROLL_THRESHOLD = 20;

const subscribe = (onChange: () => void) => {
	window.addEventListener("scroll", onChange, { passive: true });

	return () => {
		window.removeEventListener("scroll", onChange);
	};
};

const isScrolled = () => window.scrollY > SCROLL_THRESHOLD;
const isScrolledOnServer = () => false;

export const useIsScrolled = (): boolean =>
	useSyncExternalStore(subscribe, isScrolled, isScrolledOnServer);
