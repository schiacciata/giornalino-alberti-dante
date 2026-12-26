import { useRef } from "react";
import type { TouchEvent } from "react";

import { getSwipeStep } from "@/lib/reader/get-swipe-step";

export const useSwipe = (onStep: (step: number) => void) => {
	const start = useRef<{ x: number; y: number }>(null);

	const onTouchStart = (event: TouchEvent) => {
		const touch = event.touches.item(0);
		// Two fingers, or a zoomed-in page, mean the reader is looking around.
		const zoomed = (window.visualViewport?.scale ?? 1) > 1;

		start.current =
			touch && event.touches.length === 1 && !zoomed
				? { x: touch.clientX, y: touch.clientY }
				: null;
	};

	const onTouchEnd = (event: TouchEvent) => {
		const touch = event.changedTouches.item(0);

		if (!(start.current && touch)) {
			return;
		}

		const step = getSwipeStep(
			touch.clientX - start.current.x,
			touch.clientY - start.current.y
		);

		start.current = null;

		if (step !== 0) {
			onStep(step);
		}
	};

	return { onTouchStart, onTouchEnd };
};
