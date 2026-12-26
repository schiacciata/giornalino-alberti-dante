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
			<header className="border-foreground grid grid-cols-2 items-center gap-x-4 gap-y-2 border-b-4 border-double pb-2 sm:grid-cols-3">
				<Link
					className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 justify-self-start text-sm"
					params={{ year: String(issue.year) }}
					to="/archive/$year"
				>
					<ArrowLeftIcon aria-hidden="true" className="size-4" />
					{t("backToYear", { year: issue.year })}
				</Link>
				<h1 className="order-first col-span-2 text-center font-serif text-3xl font-bold italic sm:order-none sm:col-span-1">
					{title}
				</h1>
				<div className="justify-self-end">
					<DownloadLink url={issue.url} />
				</div>
			</header>
			<ClientPdfViewer slug={issue.slug} url={issue.url} />
			<p className="text-muted-foreground mx-auto max-w-2xl text-center text-sm text-pretty">
				{t("about", { title })}
			</p>
			<AdjacentIssues path={issue.path} />
		</article>
	);
};
