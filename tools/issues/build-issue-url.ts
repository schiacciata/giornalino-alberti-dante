import { SITE } from "../../src/config/site.ts";

export const buildIssueUrl = (path: string): string =>
	`https://raw.githubusercontent.com/${SITE.repository}/refs/heads/${SITE.branch}/${path}`;
