import type { Issue } from "@/types/issue";

import { ISSUES } from "./issues";
import { selectIssue } from "./select-issue";

export const findIssue = (year: number, slug: string): Issue | undefined =>
	selectIssue(ISSUES, year, slug);
