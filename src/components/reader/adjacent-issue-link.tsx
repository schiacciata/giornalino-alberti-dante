import { Link } from "@tanstack/react-router";
import { cn } from "cn";
import { useTranslation } from "react-i18next";

import { IssueCover } from "@/components/issue/issue-cover";
import { useIssueTitle } from "@/components/issue/use-issue-title";
import type { Issue } from "@/types/issue";

interface AdjacentIssueLinkProps {
	issue: Issue;
	direction: "older" | "newer";
}

export const AdjacentIssueLink = ({
	issue,
	direction,
}: AdjacentIssueLinkProps) => {
	const { t } = useTranslation("reader");
	const title = useIssueTitle(issue);

	return (
		<Link
			className={cn(
				"group bg-card hover:border-brand focus-visible:ring-ring/50 flex items-center gap-3 rounded-lg border p-3 transition-colors outline-none focus-visible:ring-3",
				direction === "newer" && "ml-auto flex-row-reverse text-right"
			)}
			params={{ slug: issue.slug, year: String(issue.year) }}
			to="/issues/$year/$slug"
		>
			<IssueCover className="w-14 shrink-0" slug={issue.slug} />
			<span className="flex flex-col">
				<span className="text-muted-foreground text-xs">{t(direction)}</span>
				<span className="group-hover:text-brand font-serif font-medium">
					{title}
				</span>
			</span>
		</Link>
	);
};
