import type { Issue } from "@/types/issue";

import { getMonthFormatter } from "./get-month-formatter";

/** `Gennaio 2026`, `January 2026`. */
export const formatIssueTitle = (
	issue: Pick<Issue, "month" | "year">,
	locale: string
): string => {
	const date = new Date(Date.UTC(issue.year, issue.month - 1, 1));
	const title = getMonthFormatter(locale).format(date);

	return title.charAt(0).toLocaleUpperCase(locale) + title.slice(1);
};
