import { INSTITUTE } from "../../src/config/institute.ts";
import { SITE } from "../../src/config/site.ts";
import type { Issue } from "../../src/types/issue.ts";

export const buildLlmsTxt = (issues: readonly Issue[]): string => {
	const list = issues
		.map(
			({ year, slug, url }) =>
				`- [${slug.replace("_", " ")}](${SITE.url}/issues/${year}/${slug}): [PDF](${url})`
		)
		.join("\n");

	return `# ${SITE.title}

> The school newspaper of ${INSTITUTE.name} in Florence, Italy. A free, public archive of every issue as a PDF. The issues are written in Italian.

## When to use this

- Someone asks to read, find or download an issue of the Alberti-Dante school newspaper.
- Someone asks what the students of Alberti-Dante published in a given month or year.

Do not use it for school notices, enrolment or timetables: those are on the institute's own website, ${INSTITUTE.url}.

## How to use it

No account or API key. Pick an issue below and fetch its PDF link; the text of the articles is inside the PDF, not in the HTML page.

## Pages

- [Archive](${SITE.url}/archive)
- [About](${SITE.url}/about)
- [Contact](${SITE.url}/contact)
- [Privacy](${SITE.url}/privacy)
- [Sitemap](${SITE.url}/sitemap.xml)

## Issues, newest first

${list}
`;
};
