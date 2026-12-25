import type { Issue } from "@/types/issue";
import type { IssueYear } from "@/types/issue-year";

/** `issues` must be sorted newest first; years and their issues keep that order. */
export const groupIssuesByYear = (issues: readonly Issue[]): IssueYear[] => {
	const years = new Map<number, Issue[]>();

	for (const issue of issues) {
		const group = years.get(issue.year);

		if (group) {
			group.push(issue);
		} else {
			years.set(issue.year, [issue]);
		}
	}

	return Array.from(years, ([year, grouped]) => ({ year, issues: grouped }));
};
