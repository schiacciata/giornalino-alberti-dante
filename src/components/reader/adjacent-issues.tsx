import { useTranslation } from "react-i18next";

import { ISSUES } from "@/lib/issues/issues";
import { selectAdjacentIssues } from "@/lib/issues/select-adjacent-issues";

import { AdjacentIssueLink } from "./adjacent-issue-link";

export const AdjacentIssues = ({ path }: { path: string }) => {
	const { t } = useTranslation("reader");
	const { older, newer } = selectAdjacentIssues(ISSUES, path);

	return (
		<nav
			aria-label={t("otherIssues")}
			className="border-foreground mt-6 flex justify-between gap-4 border-t-2 pt-6"
		>
			{older ? <AdjacentIssueLink direction="older" issue={older} /> : null}
			{newer ? <AdjacentIssueLink direction="newer" issue={newer} /> : null}
		</nav>
	);
};
