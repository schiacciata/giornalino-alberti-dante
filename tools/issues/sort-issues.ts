import type { Issue } from "../../src/types/issue.ts";

/** Returns a copy of the issues, newest first. */
export const sortIssues = (issues: readonly Issue[]): Issue[] =>
	issues.toSorted((a, b) => b.year - a.year || b.month - a.month);
