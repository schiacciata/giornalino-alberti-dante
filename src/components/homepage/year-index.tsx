import { Link } from "@tanstack/react-router";
import { useId } from "react";
import { useTranslation } from "react-i18next";

import { SectionHeading } from "@/components/layout/section-heading";
import { getIssueYears } from "@/lib/issues/get-issue-years";

export const YearIndex = () => {
	const { t } = useTranslation("home");
	const headingId = useId();
	const years = getIssueYears().toSorted((a, b) => b.year - a.year);

	return (
		<section aria-labelledby={headingId} className="flex flex-col gap-6">
			<SectionHeading id={headingId} title={t("years")} />
			<ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
				{years.map(({ year, issues }) => (
					<li key={year}>
						<Link
							className="bg-card hover:border-brand focus-visible:ring-ring/50 group flex flex-col items-center gap-1 rounded-lg border p-6 transition outline-none focus-visible:ring-3 motion-safe:hover:-translate-y-1"
							params={{ year: String(year) }}
							to="/archive/$year"
						>
							<span className="group-hover:text-brand font-serif text-4xl font-bold">
								{year}
							</span>
							<span className="text-muted-foreground text-xs tracking-widest uppercase">
								{t("issueCount", { count: issues.length })}
							</span>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
};
