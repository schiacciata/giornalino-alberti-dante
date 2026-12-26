import { Link } from "@tanstack/react-router";
import { useId } from "react";
import { useTranslation } from "react-i18next";

import { IssueGrid } from "@/components/issue/issue-grid";
import type { IssueYear } from "@/types/issue-year";

export const ArchiveYearSection = ({ year, issues }: IssueYear) => {
	const { t } = useTranslation("archive");
	const headingId = useId();

	return (
		<section
			aria-labelledby={headingId}
			className="border-foreground flex scroll-mt-24 flex-col gap-6 border-t-2 pt-4 md:flex-row md:gap-10"
			id={`year-${year}`}
		>
			{/* The year stays beside its covers while they scroll by. */}
			<div className="flex items-baseline gap-3 self-start md:sticky md:top-20 md:w-36 md:shrink-0 md:flex-col md:gap-1">
				<h2 className="font-serif text-5xl font-bold" id={headingId}>
					<Link
						className="hover:text-brand transition-colors"
						params={{ year: String(year) }}
						to="/archive/$year"
					>
						{year}
					</Link>
				</h2>
				<p className="text-muted-foreground text-xs tracking-widest uppercase">
					{t("issueCount", { count: issues.length })}
				</p>
			</div>
			<IssueGrid issues={issues} />
		</section>
	);
};
