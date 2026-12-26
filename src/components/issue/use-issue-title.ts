import { useTranslation } from "react-i18next";

import type { Issue } from "@/types/issue";

import { formatIssueTitle } from "./format-issue-title";

export const useIssueTitle = (issue: Issue): string => {
	const { i18n } = useTranslation();

	return formatIssueTitle(issue, i18n.resolvedLanguage ?? "it");
};
