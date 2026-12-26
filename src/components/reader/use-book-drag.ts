import { useRef } from "react";
import type { PointerEvent } from "react";

import { getTapStep } from "@/lib/book/get-tap-step";
import { getTurnAngle } from "@/lib/book/get-turn-angle";
import { shouldTurn } from "@/lib/book/should-turn";

// Movement below this is a click, not the start of a drag.
const SLOP = 6;

interface Drag {
	x: number;
	y: number;
	time: number;
	step: number;
	progress: number;
	leaf: HTMLElement | null;
}

interface BookDrag {
	turned: number;
	maxTurned: number;
	pageWidth: number;
	spread: boolean;
	onTurn: (step: number) => void;
}

/** Lets the pointer, mouse or finger, take a leaf and turn it. */
export const useBookDrag = ({
	turned,
	maxTurned,
	pageWidth,
	spread,
	onTurn,
}: BookDrag) => {
	const drag = useRef<Drag>(null);

	const release = () => {
		const leaf = drag.current?.leaf;

		leaf?.style.removeProperty("--angle");
		leaf?.toggleAttribute("data-dragging", false);
		drag.current = null;
	};

	const onPointerDown = (event: PointerEvent<HTMLElement>) => {
		const onControl =
			event.target instanceof Element &&
			event.target.closest("a, button") !== null;

		if (event.button !== 0 || !event.isPrimary || onControl) {
			return;
		}

		drag.current = {
			x: event.clientX,
			y: event.clientY,
			time: event.timeStamp,
			step: 0,
			progress: 0,
			leaf: null,
		};
	};

	const onPointerMove = (event: PointerEvent<HTMLElement>) => {
		const { current } = drag;

		if (!current) {
			return;
		}

		const deltaX = event.clientX - current.x;

		const sideways =
			Math.abs(deltaX) > Math.abs(event.clientY - current.y) &&
			Math.abs(deltaX) > SLOP;

		if (current.step === 0 && sideways) {
			const step = deltaX < 0 ? 1 : -1;

			if (turned + step < 0 || turned + step > maxTurned) {
				return;
			}

			current.step = step;
			current.leaf = event.currentTarget.querySelector(
				`[data-leaf="${step > 0 ? turned : turned - 1}"]`
			);
			current.leaf?.toggleAttribute("data-dragging", true);
			event.currentTarget.setPointerCapture(event.pointerId);
		}

		if (current.step !== 0) {
			// An open book takes a longer drag to cross than a single page.
			const travel = pageWidth * (spread ? 1.5 : 1);

			current.progress = Math.max(
				0,
				Math.min((-deltaX * current.step) / travel, 1)
			);
			current.leaf?.style.setProperty(
				"--angle",
				`${getTurnAngle(current.step, current.progress)}deg`
			);
		}
	};

	const onPointerUp = (event: PointerEvent<HTMLElement>) => {
		const { current } = drag;

		if (!current) {
			return;
		}

		const duration = event.timeStamp - current.time;

		const moved = Math.hypot(
			event.clientX - current.x,
			event.clientY - current.y
		);

		const { left, width } = event.currentTarget.getBoundingClientRect();

		release();

		if (current.step !== 0) {
			if (shouldTurn(current.progress, duration)) {
				onTurn(current.step);
			}
		} else if (moved <= SLOP) {
			onTurn(getTapStep((event.clientX - left) / width, spread));
		}
	};

	return {
		onPointerDown,
		onPointerMove,
		onPointerUp,
		onPointerCancel: release,
	};
};
