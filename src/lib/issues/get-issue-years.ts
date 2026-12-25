import type { IssueYear } from "@/types/issue-year";

import { groupIssuesByYear } from "./group-issues-by-year";
import { ISSUES } from "./issues";

export const getIssueYears = (): IssueYear[] => groupIssuesByYear(ISSUES);
