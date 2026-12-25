import { expect, test } from "bun:test";

import { makeTestIssue } from "./make-test-issue";
import { selectAdjacentIssues } from "./select-adjacent-issues";

const newest = makeTestIssue(2026, 1);
const middle = makeTestIssue(2025, 6);
const oldest = makeTestIssue(2025, 2);
const issues = [newest, middle, oldest];

test("returns both neighbours, across years", () => {
	expect(selectAdjacentIssues(issues, middle.path)).toEqual({
		older: oldest,
		newer: newest,
	});
});

test("has no neighbour past either end or for an unknown path", () => {
	expect(selectAdjacentIssues(issues, newest.path).newer).toBeUndefined();
	expect(selectAdjacentIssues(issues, oldest.path).older).toBeUndefined();
	expect(selectAdjacentIssues(issues, "pdfs/nope.pdf")).toEqual({
		older: undefined,
		newer: undefined,
	});
});
