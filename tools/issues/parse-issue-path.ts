import type { Issue } from "../../src/types/issue.ts";
import { buildIssueUrl } from "./build-issue-url.ts";
import { ITALIAN_MONTHS } from "./italian-months.ts";

const ISSUE_PATH =
	/^pdfs\/(?<year>\d{4})\/(?<slug>(?<name>[a-z]+)_(?<fileYear>\d{4}))\.pdf$/u;

/** Turns a repository path (forward slashes) into an issue, or throws if it is badly named. */
export const parseIssuePath = (path: string): Issue => {
	const { year, slug, name, fileYear } = ISSUE_PATH.exec(path)?.groups ?? {};

	const months: readonly (string | undefined)[] = ITALIAN_MONTHS;
	const month = months.indexOf(name) + 1;

	if (
		year === undefined ||
		slug === undefined ||
		month === 0 ||
		year !== fileYear
	) {
		throw new Error(
			`Invalid issue file "${path}": expected pdfs/<year>/<month>_<year>.pdf, with a lowercase Italian month and the same year twice (e.g. pdfs/2026/gennaio_2026.pdf).`
		);
	}

	return { year: Number(year), month, slug, path, url: buildIssueUrl(path) };
};
