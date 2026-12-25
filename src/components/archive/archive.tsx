import { useTranslation } from "react-i18next";

import { getIssueYears } from "@/lib/issues/get-issue-years";

import { ArchiveYearSection } from "./archive-year-section";
import { YearJump } from "./year-jump";

export const Archive = () => {
	const { t } = useTranslation("archive");
	const years = getIssueYears().toSorted((a, b) => b.year - a.year);

	return (
		<div className="flex flex-col gap-10">
			<div className="border-foreground flex flex-col gap-4 border-b-4 border-double pb-6">
				<h1 className="font-serif text-4xl font-bold sm:text-5xl">
					{t("title")}
				</h1>
				<YearJump years={years.map(({ year }) => year)} />
			</div>
			{years.length === 0 ? (
				<p className="text-muted-foreground">{t("empty")}</p>
			) : null}
			{years.map(({ year, issues }) => (
				<ArchiveYearSection issues={issues} key={year} year={year} />
			))}
		</div>
	);
};
