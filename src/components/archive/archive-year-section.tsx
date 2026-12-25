import { Link } from "@tanstack/react-router";
import { useId } from "react";

import { IssueGrid } from "@/components/issue/issue-grid";
import type { IssueYear } from "@/types/issue-year";

export const ArchiveYearSection = ({ year, issues }: IssueYear) => {
	const headingId = useId();

	return (
		<section
			aria-labelledby={headingId}
			className="flex scroll-mt-24 flex-col gap-6"
			id={`year-${year}`}
		>
			<h2
				className="border-b pb-2 font-serif text-3xl font-semibold"
				id={headingId}
			>
				<Link
					className="underline-offset-4 hover:underline"
					params={{ year: String(year) }}
					to="/archive/$year"
				>
					{year}
				</Link>
			</h2>
			<IssueGrid issues={issues} />
		</section>
	);
};
