import { describe, expect, test } from "bun:test";

import { clampPage } from "./clamp-page";
import { getLoadPercent } from "./get-load-percent";
import { getPageStep } from "./get-page-step";
import { getPageWidth } from "./get-page-width";

describe("clampPage", () => {
	test("keeps the page inside the document", () => {
		expect(clampPage(0, 5)).toBe(1);
		expect(clampPage(3, 5)).toBe(3);
		expect(clampPage(6, 5)).toBe(5);
	});

	test("stays on the first page while the document is empty", () => {
		expect(clampPage(2, 0)).toBe(1);
	});
});

describe("getPageStep", () => {
	test("maps the horizontal arrows only", () => {
		expect(getPageStep("ArrowLeft")).toBe(-1);
		expect(getPageStep("ArrowRight")).toBe(1);
		expect(getPageStep("ArrowDown")).toBe(0);
	});
});

describe("getPageWidth", () => {
	test("follows the container up to the maximum", () => {
		expect(getPageWidth(320.6)).toBe(320);
		expect(getPageWidth(1200)).toBe(800);
	});
});

describe("getLoadPercent", () => {
	test("needs a known size and never exceeds 100", () => {
		expect(getLoadPercent(10, 0)).toBeUndefined();
		expect(getLoadPercent(1, 4)).toBe(25);
		expect(getLoadPercent(9, 4)).toBe(100);
	});
});
