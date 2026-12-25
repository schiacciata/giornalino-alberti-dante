import { useIssueTitle } from "@/components/issue/use-issue-title";
import type { Issue } from "@/types/issue";

import { ClientPdfViewer } from "./client-pdf-viewer";
import { DownloadLink } from "./download-link";

export const ReaderIssue = ({ issue }: { issue: Issue }) => {
	const title = useIssueTitle(issue);

	return (
		<article className="mx-auto flex w-full max-w-[800px] flex-col gap-6">
			<header className="flex flex-wrap items-center justify-between gap-4">
				<h1 className="text-2xl font-bold">{title}</h1>
				<DownloadLink url={issue.url} />
			</header>
			<ClientPdfViewer url={issue.url} />
		</article>
	);
};
