import { SITE } from "@/config/site";
import type { Issue } from "@/types/issue";

import { buildBreadcrumbs } from "./build-breadcrumbs";

export const buildIssueJsonLd = ({
	issue,
	title,
	path,
	image,
}: {
	issue: Issue;
	title: string;
	path: string;
	image: string;
}) => ({
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "PublicationIssue",
			name: title,
			url: new URL(path, SITE.url).href,
			image: new URL(image, SITE.url).href,
			datePublished: `${issue.year}-${String(issue.month).padStart(2, "0")}`,
			inLanguage: "it",
			isPartOf: { "@id": `${SITE.url}/#periodical`, name: SITE.title },
			encoding: {
				"@type": "MediaObject",
				contentUrl: issue.url,
				encodingFormat: "application/pdf",
			},
		},
		buildBreadcrumbs([
			{ name: `${issue.year}`, path: `/archive/${issue.year}` },
			{ name: title, path },
		]),
	],
});
