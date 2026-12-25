import type { Issue } from "@/types/issue";

/** Test fixture. */
export const makeTestIssue = (year: number, month: number): Issue => {
	const slug = `${month}_${year}`;
	const path = `pdfs/${year}/${slug}.pdf`;

	return { year, month, slug, path, url: `https://example.test/${path}` };
};
