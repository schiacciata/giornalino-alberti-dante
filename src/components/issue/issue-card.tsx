import { Link } from "@tanstack/react-router";

import type { Issue } from "@/types/issue";

import { IssueBooklet } from "./issue-booklet";
import { useIssueTitle } from "./use-issue-title";

export const IssueCard = ({ issue }: { issue: Issue }) => {
	const title = useIssueTitle(issue);

	return (
		<Link
			className="group focus-visible:ring-ring/50 flex flex-col gap-4 rounded-md outline-none focus-visible:ring-3"
			params={{ slug: issue.slug, year: String(issue.year) }}
			to="/issues/$year/$slug"
		>
			<IssueBooklet slug={issue.slug} />
			<span className="group-hover:text-brand border-border border-t pt-2 font-serif text-lg font-medium transition-colors">
				{title}
			</span>
		</Link>
	);
};
