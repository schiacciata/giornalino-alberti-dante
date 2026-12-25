import type { Issue } from "@/types/issue";

export const selectIssue = (
	issues: readonly Issue[],
	year: number,
	slug: string
): Issue | undefined =>
	issues.find((issue) => issue.year === year && issue.slug === slug);
