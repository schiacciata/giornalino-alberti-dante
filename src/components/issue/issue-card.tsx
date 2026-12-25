import { Link } from "@tanstack/react-router";

import type { Issue } from "@/types/issue";

import { IssueCover } from "./issue-cover";
import { useIssueTitle } from "./use-issue-title";

export const IssueCard = ({ issue }: { issue: Issue }) => {
	const title = useIssueTitle(issue);

	return (
		<Link
			className="group focus-visible:ring-ring/50 flex flex-col gap-3 rounded-md outline-none focus-visible:ring-3"
			params={{ slug: issue.slug, year: String(issue.year) }}
			to="/issues/$year/$slug"
		>
			<IssueCover
				className="transition duration-300 group-hover:shadow-xl motion-safe:group-hover:-translate-y-1.5"
				slug={issue.slug}
			/>
			<span className="group-hover:text-brand font-serif text-lg font-medium transition-colors">
				{title}
			</span>
		</Link>
	);
};
