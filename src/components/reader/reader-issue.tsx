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
		<article className="-mt-4 flex w-full flex-col gap-3">
			<header className="border-foreground flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b-4 border-double pb-2">
				<Link
					className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm"
					params={{ year: String(issue.year) }}
					to="/archive/$year"
				>
					<ArrowLeftIcon aria-hidden="true" className="size-4" />
					{t("backToYear", { year: issue.year })}
				</Link>
				<h1 className="font-serif text-2xl font-bold sm:text-3xl">{title}</h1>
				<DownloadLink url={issue.url} />
			</header>
			<ClientPdfViewer slug={issue.slug} url={issue.url} />
			<AdjacentIssues path={issue.path} />
		</article>
	);
};
