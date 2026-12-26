import { useCallback, useRef, useSyncExternalStore } from "react";

import { logger } from "@/lib/logger";

const subscribe = (onChange: () => void) => {
	document.addEventListener("fullscreenchange", onChange);

	return () => {
		document.removeEventListener("fullscreenchange", onChange);
	};
};

export const useFullscreen = () => {
	const ref = useRef<HTMLDivElement>(null);

	const isFullscreen = useSyncExternalStore(
		subscribe,
		() => document.fullscreenElement !== null,
		() => false
	);

	// iPhones cannot put anything but a video full screen.
	const isSupported = useSyncExternalStore(
		subscribe,
		() => document.fullscreenEnabled,
		() => false
	);

	const request = useCallback(async () => {
		try {
			await (document.fullscreenElement
				? document.exitFullscreen()
				: ref.current?.requestFullscreen());
		} catch (error) {
			logger.error("Full screen was refused", error);
		}
	}, []);

	const handleToggle = useCallback(() => {
		void request();
	}, [request]);

	return { ref, isFullscreen, isSupported, handleToggle };
};
