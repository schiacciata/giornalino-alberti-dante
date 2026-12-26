import { IssueCover } from "./issue-cover";

import "@/styles/cover.css";

export const IssueBooklet = ({
	slug,
	priority,
}: {
	slug: string;
	priority?: boolean;
}) => (
	<span className="block" data-booklet>
		<span>
			<IssueCover
				className="shadow-none ring-0"
				priority={priority ?? false}
				slug={slug}
			/>
		</span>
	</span>
);
