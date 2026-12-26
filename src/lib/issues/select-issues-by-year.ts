import type { Issue } from "@/types/issue";

export const selectIssuesByYear = (
	issues: readonly Issue[],
	year: number
): Issue[] => issues.filter((issue) => issue.year === year);
