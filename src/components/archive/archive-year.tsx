import { Link } from "@tanstack/react-router";
import { ArrowLeftIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { IssueGrid } from "@/components/issue/issue-grid";
import { NotFound } from "@/components/not-found/not-found";
import { getIssuesByYear } from "@/lib/issues/get-issues-by-year";

export const ArchiveYear = ({ year }: { year: number }) => {
	const { t } = useTranslation("archive");
	const issues = Number.isInteger(year) ? getIssuesByYear(year) : [];

	if (issues.length === 0) {
		return <NotFound />;
	}

	return (
		<div className="flex flex-col gap-6">
			<Link
				className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 self-start text-sm"
				to="/archive"
			>
				<ArrowLeftIcon aria-hidden className="size-4" />
				{t("back")}
			</Link>
			<h1 className="border-foreground border-b-4 border-double pb-6 font-serif text-4xl font-bold sm:text-5xl">
				{t("yearTitle", { year })}
			</h1>
			<IssueGrid issues={issues} />
		</div>
	);
};
