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

	if (!issue) {
		return buildHead({});
	}

	const title = formatSlugTitle(issue.slug);

	return buildHead({
		title,
		description: `${title}: leggi online o scarica il PDF del Giornalino Alberti Dante, il giornalino scolastico dell'istituto Alberti-Dante di Firenze.`,
		path: `/issues/${issue.year}/${issue.slug}`,
	});
};
