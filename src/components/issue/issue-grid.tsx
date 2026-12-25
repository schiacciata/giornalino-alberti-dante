import type { Issue } from "@/types/issue";

import { IssueCard } from "./issue-card";

export const IssueGrid = ({ issues }: { issues: Issue[] }) => (
	<ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{issues.map((issue) => (
			<li key={issue.slug}>
				<IssueCard issue={issue} />
			</li>
		))}
	</ul>
);
