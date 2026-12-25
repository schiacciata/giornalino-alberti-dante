import { expect, test } from "bun:test";

import { makeTestIssue } from "./make-test-issue";
import { selectIssue } from "./select-issue";
import { selectIssuesByYear } from "./select-issues-by-year";
import { selectLatestIssues } from "./select-latest-issues";

const january = makeTestIssue(2026, 1);
const december = makeTestIssue(2025, 12);
const issues = [january, december];

test("selects the latest issues", () => {
	expect(selectLatestIssues(issues, 1)).toEqual([january]);
	expect(selectLatestIssues(issues, 6)).toEqual(issues);
	expect(selectLatestIssues(issues, -1)).toEqual([]);
});

test("selects the issues of a year", () => {
	expect(selectIssuesByYear(issues, 2025)).toEqual([december]);
	expect(selectIssuesByYear(issues, 2020)).toEqual([]);
});

test("finds an issue by year and slug", () => {
	expect(selectIssue(issues, 2025, december.slug)).toBe(december);
	expect(selectIssue(issues, 2026, december.slug)).toBeUndefined();
});
