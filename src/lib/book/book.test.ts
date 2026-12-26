import { describe, expect, test } from "bun:test";

import { getBookPageWidth } from "./get-book-page-width";
import { getLeafPages } from "./get-leaf-pages";
import { getLeafWindow } from "./get-leaf-window";
import { getMaxTurned } from "./get-max-turned";
import { getPageOfTurned } from "./get-page-of-turned";
import { getShownPages } from "./get-shown-pages";
import { getTapStep } from "./get-tap-step";
import { getTurnAngle } from "./get-turn-angle";
import { getTurned } from "./get-turned";
import { shouldTurn } from "./should-turn";

describe("an open book", () => {
	test("shows the cover alone, then facing pages", () => {
		expect(getShownPages(0, 5, true)).toEqual([1]);
		expect(getShownPages(1, 5, true)).toEqual([2, 3]);
		expect(getShownPages(2, 4, true)).toEqual([4]);
	});

	test("maps pages to turned leaves and back", () => {
		expect(getTurned(3, true)).toBe(1);
		expect(getPageOfTurned(1, true)).toBe(2);
		expect(getPageOfTurned(0, true)).toBe(1);
		expect(getMaxTurned(4, true)).toBe(2);
		expect(getMaxTurned(5, true)).toBe(2);
	});

	test("leaves the last back blank", () => {
		expect(getLeafPages(2, 5, true)).toEqual({ front: 5, back: undefined });
		expect(getLeafWindow(0, 5, true)).toEqual([0, 1]);
	});
});

describe("a single page", () => {
	test("is one leaf per page", () => {
		expect(getShownPages(2, 5, false)).toEqual([3]);
		expect(getMaxTurned(5, false)).toBe(4);
		expect(getMaxTurned(0, false)).toBe(0);
	});
});

describe("turning", () => {
	test("follows the drag both ways", () => {
		expect(getTurnAngle(1, 0.5)).toBe(-90);
		expect(getTurnAngle(-1, 0)).toBe(-180);
	});

	test("completes a long drag or a flick", () => {
		expect(shouldTurn(0.4, 2000)).toBe(true);
		expect(shouldTurn(0.1, 100)).toBe(true);
		expect(shouldTurn(0.1, 2000)).toBe(false);
	});

	test("goes where the click lands", () => {
		expect(getTapStep(0.2, true)).toBe(-1);
		expect(getTapStep(0.4, false)).toBe(1);
	});

	test("keeps a whole page on screen", () => {
		const size = { containerWidth: 1000, viewportHeight: 900, spread: true };

		expect(getBookPageWidth({ ...size, ratio: 0.7 })).toBe(454);
	});
});
