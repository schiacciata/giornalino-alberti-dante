import { expect, test } from "bun:test";

import { groupIssuesByYear } from "./group-issues-by-year";
import { makeTestIssue } from "./make-test-issue";

test("groups by year, keeping newest first", () => {
	const january = makeTestIssue(2026, 1);
	const december = makeTestIssue(2025, 12);
	const may = makeTestIssue(2025, 5);

	expect(groupIssuesByYear([january, december, may])).toEqual([
		{ year: 2026, issues: [january] },
		{ year: 2025, issues: [december, may] },
	]);
	expect(groupIssuesByYear([])).toEqual([]);
});
