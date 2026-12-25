import { findIssue } from "@/lib/issues/find-issue";
import { buildHead } from "@/lib/seo/build-head";

import { formatSlugTitle } from "./format-slug-title";

export const buildReaderHead = ({
	year,
	slug,
}: {
	year: string;
	slug: string;
}) => {
	const issue = findIssue(Number(year), slug);

	return buildHead(issue ? { title: formatSlugTitle(issue.slug) } : {});
};
