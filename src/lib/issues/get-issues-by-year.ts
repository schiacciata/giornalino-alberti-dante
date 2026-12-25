import type { Issue } from "@/types/issue";

import { ISSUES } from "./issues";
import { selectIssuesByYear } from "./select-issues-by-year";

export const getIssuesByYear = (year: number): Issue[] =>
	selectIssuesByYear(ISSUES, year);
