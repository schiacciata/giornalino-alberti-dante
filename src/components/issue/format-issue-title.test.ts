import { describe, expect, test } from "bun:test";

import { formatIssueTitle } from "./format-issue-title";

describe("formatIssueTitle", () => {
	test("capitalizes the Italian month", () => {
		expect(formatIssueTitle({ month: 1, year: 2026 }, "it")).toBe(
			"Gennaio 2026"
		);
	});

	test("formats in English", () => {
		expect(formatIssueTitle({ month: 12, year: 2023 }, "en")).toBe(
			"December 2023"
		);
	});
});
