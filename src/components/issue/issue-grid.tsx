import type { Issue } from "@/types/issue";

import { IssueCard } from "./issue-card";

export const IssueGrid = ({ issues }: { issues: Issue[] }) => (
	<ul className="grid w-full grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
		{issues.map((issue) => (
			<li key={issue.slug}>
				<IssueCard issue={issue} />
			</li>
		))}
	</ul>
);
