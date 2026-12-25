import type { Issue } from "@/types/issue";

import { ISSUES } from "./issues";
import { selectLatestIssues } from "./select-latest-issues";

export const getLatestIssues = (count: number): Issue[] =>
	selectLatestIssues(ISSUES, count);
