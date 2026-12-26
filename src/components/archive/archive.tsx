import { useTranslation } from "react-i18next";

import { PageHeader } from "@/components/layout/page-header";
import { getIssueYears } from "@/lib/issues/get-issue-years";

import { ArchiveYearSection } from "./archive-year-section";
import { YearJump } from "./year-jump";

export const Archive = () => {
	const { t } = useTranslation("archive");
	const years = getIssueYears().toSorted((a, b) => b.year - a.year);

	return (
		<div className="flex flex-col gap-12">
			<PageHeader subtitle={t("subtitle")} title={t("title")}>
				<YearJump years={years.map(({ year }) => year)} />
			</PageHeader>
			{years.length === 0 ? (
				<p className="text-muted-foreground">{t("empty")}</p>
			) : null}
			{years.map(({ year, issues }) => (
				<ArchiveYearSection issues={issues} key={year} year={year} />
			))}
		</div>
	);
};
