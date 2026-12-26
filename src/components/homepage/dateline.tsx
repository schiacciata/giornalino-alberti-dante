import { useTranslation } from "react-i18next";

import { useIssueTitle } from "@/components/issue/use-issue-title";
import { ISSUES } from "@/lib/issues/issues";
import type { Issue } from "@/types/issue";

/** The strip under a newspaper's name: how many issues, and the last one. */
export const Dateline = ({ latest }: { latest: Issue }) => {
	const { t } = useTranslation("home");
	const title = useIssueTitle(latest);

	return (
		<p className="border-foreground text-muted-foreground flex justify-between gap-4 border-y py-2 text-xs tracking-widest uppercase">
			<span>{t("issueCount", { count: ISSUES.length })}</span>
			<span>{title}</span>
		</p>
	);
};
