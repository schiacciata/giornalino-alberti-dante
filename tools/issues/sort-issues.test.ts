import { expect, test } from "bun:test";

import { parseIssuePath } from "./parse-issue-path.ts";
import { sortIssues } from "./sort-issues.ts";

test("sorts newest first without mutating the input", () => {
	const issues = [
		"pdfs/2025/dicembre_2025.pdf",
		"pdfs/2026/gennaio_2026.pdf",
		"pdfs/2025/febbraio_2025.pdf",
	].map(parseIssuePath);

	expect(sortIssues(issues).map((issue) => issue.slug)).toEqual([
		"gennaio_2026",
		"dicembre_2025",
		"febbraio_2025",
	]);
	expect(issues[0]?.slug).toBe("dicembre_2025");
});
