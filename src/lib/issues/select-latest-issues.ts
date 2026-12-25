import type { Issue } from "@/types/issue";

/** `issues` must be sorted newest first. */
export const selectLatestIssues = (
	issues: readonly Issue[],
	count: number
): Issue[] => issues.slice(0, Math.max(0, count));
