import { describe, expect, test } from "bun:test";

import { parseIssuePath } from "./parse-issue-path.ts";

describe("parseIssuePath", () => {
	test("reads year, month, slug and raw GitHub URL", () => {
		expect(parseIssuePath("pdfs/2026/gennaio_2026.pdf")).toEqual({
			year: 2026,
			month: 1,
			slug: "gennaio_2026",
			path: "pdfs/2026/gennaio_2026.pdf",
			url: "https://raw.githubusercontent.com/schiacciata/giornalino-alberti-dante/refs/heads/master/pdfs/2026/gennaio_2026.pdf",
		});
	});

	test.each([
		"pdfs/2026/january_2026.pdf",
		"pdfs/2026/Gennaio_2026.pdf",
		"pdfs/2026/gennaio_2025.pdf",
		"pdfs/2026/gennaio_2026.PDF",
		"pdfs/2026/gennaio-2026.pdf",
		"pdfs/gennaio_2026.pdf",
		"pdfs/2026/extra/gennaio_2026.pdf",
	])("rejects %s", (path) => {
		expect(() => parseIssuePath(path)).toThrow(path);
	});
});
