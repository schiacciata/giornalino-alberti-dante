import type { Issue } from "../../src/types/issue.ts";
import { listPdfPaths } from "./list-pdf-paths.ts";
import { parseIssuePath } from "./parse-issue-path.ts";
import { sortIssues } from "./sort-issues.ts";

export const scanIssues = async (root: string): Promise<Issue[]> => {
	const paths = await listPdfPaths(root);

	return sortIssues(paths.map(parseIssuePath));
};
