import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { buttonVariants } from "@/components/ui/button";
import { getIssueYears } from "@/lib/issues/get-issue-years";

/** Links to every year, marking the one on screen. */
export const YearPager = ({ current }: { current: number }) => {
	const { t } = useTranslation("archive");
	const years = getIssueYears().toSorted((a, b) => b.year - a.year);

	return (
		<nav aria-label={t("otherYears")}>
			<ul className="flex flex-wrap justify-center gap-2">
				{years.map(({ year }) => (
					<li key={year}>
						<Link
							className={buttonVariants({
								size: "sm",
								variant: year === current ? "default" : "outline",
							})}
							params={{ year: String(year) }}
							to="/archive/$year"
						>
							{year}
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
};
