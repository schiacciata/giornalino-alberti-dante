import { describe, expect, test } from "bun:test";

import { getPageWindow } from "./get-page-window";
import { getSwipeStep } from "./get-swipe-step";

describe("getPageWindow", () => {
	test("keeps the neighbours of a page, last first", () => {
		expect(getPageWindow(3, 10)).toEqual([4, 3, 2]);
	});

	test("stops at the first and last pages", () => {
		expect(getPageWindow(1, 10)).toEqual([2, 1]);
		expect(getPageWindow(10, 10)).toEqual([10, 9]);
		expect(getPageWindow(1, 1)).toEqual([1]);
	});
});

describe("getSwipeStep", () => {
	test("turns with a horizontal swipe", () => {
		expect(getSwipeStep(-80, 10)).toBe(1);
		expect(getSwipeStep(80, -10)).toBe(-1);
	});

	test("ignores taps and vertical scrolling", () => {
		expect(getSwipeStep(20, 0)).toBe(0);
		expect(getSwipeStep(-60, 200)).toBe(0);
	});
});
