import type { Issue } from "@/types/issue";

/** The issues published right before and after `path`, from a newest-first list. */
export const selectAdjacentIssues = (
	issues: readonly Issue[],
	path: string
) => {
	const index = issues.findIndex((issue) => issue.path === path);

	if (index === -1) {
		return { older: undefined, newer: undefined };
	}

	return { older: issues[index + 1], newer: issues[index - 1] };
};
