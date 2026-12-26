import { Link } from "@tanstack/react-router";
import { ArrowLeftIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { IssueGrid } from "@/components/issue/issue-grid";
import { PageHeader } from "@/components/layout/page-header";
import { NotFound } from "@/components/not-found/not-found";
import { getIssuesByYear } from "@/lib/issues/get-issues-by-year";

import { YearPager } from "./year-pager";

export const ArchiveYear = ({ year }: { year: number }) => {
	const { t } = useTranslation("archive");
	const issues = Number.isInteger(year) ? getIssuesByYear(year) : [];

	if (issues.length === 0) {
		return <NotFound />;
	}

	return (
		<div className="flex flex-col gap-10">
			<Link
				className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 self-start text-sm"
				to="/archive"
			>
				<ArrowLeftIcon aria-hidden className="size-4" />
				{t("back")}
			</Link>
			<PageHeader
				subtitle={t("issueCount", { count: issues.length })}
				title={t("yearTitle", { year })}
			>
				<YearPager current={year} />
			</PageHeader>
			<p className="text-muted-foreground mx-auto max-w-2xl text-center text-sm text-pretty">
				{t("yearIntro", { year })}
			</p>
			<IssueGrid issues={issues} />
		</div>
	);
};
