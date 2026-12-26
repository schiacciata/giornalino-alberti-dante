import { Link } from "@tanstack/react-router";
import { ArrowLeftIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useIssueTitle } from "@/components/issue/use-issue-title";
import type { Issue } from "@/types/issue";

import { AdjacentIssues } from "./adjacent-issues";
import { ClientPdfViewer } from "./client-pdf-viewer";
import { DownloadLink } from "./download-link";

export const ReaderIssue = ({ issue }: { issue: Issue }) => {
	const { t } = useTranslation("reader");
	const title = useIssueTitle(issue);

	return (
		<article className="mx-auto flex w-full max-w-[800px] flex-col gap-6">
			<header className="border-foreground flex flex-col gap-3 border-b-4 border-double pb-4">
				<Link
					className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 self-start text-sm"
					params={{ year: String(issue.year) }}
					to="/archive/$year"
				>
					<ArrowLeftIcon aria-hidden="true" className="size-4" />
					{t("backToYear", { year: issue.year })}
				</Link>
				<div className="flex flex-wrap items-end justify-between gap-4">
					<h1 className="font-serif text-4xl font-bold">{title}</h1>
					<DownloadLink url={issue.url} />
				</div>
			</header>
			<ClientPdfViewer slug={issue.slug} url={issue.url} />
			<AdjacentIssues path={issue.path} />
		</article>
	);
};
