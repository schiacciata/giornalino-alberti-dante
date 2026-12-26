import { NotFound } from "@/components/not-found/not-found";
import { findIssue } from "@/lib/issues/find-issue";

import { ReaderIssue } from "./reader-issue";

export const Reader = ({ year, slug }: { year: number; slug: string }) => {
	const issue = findIssue(year, slug);

	if (!issue) {
		return <NotFound />;
	}

	return <ReaderIssue issue={issue} key={issue.path} />;
};
