import { findIssue } from "@/lib/issues/find-issue";
import { buildHead } from "@/lib/seo/build-head";
import { buildIssueJsonLd } from "@/lib/seo/build-issue-json-ld";

import { coverPath } from "../../../tools/covers/cover-path";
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
		return buildHead({ noIndex: true });
	}

	const title = formatSlugTitle(issue.slug);

	const path = `/issues/${issue.year}/${issue.slug}`;
	const cover = `/${coverPath(issue.slug)}`;

	return buildHead({
		title,
		description: `${title}: leggi online o scarica il PDF del Giornalino Alberti Dante, il giornalino scolastico dell'istituto Alberti-Dante di Firenze.`,
		path,
		image: { path: cover },
		jsonLd: buildIssueJsonLd({ issue, title, path, image: cover }),
	});
};
