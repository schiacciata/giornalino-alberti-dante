import { expect, test } from "bun:test";

import { formatSlugTitle } from "./format-slug-title";

test("turns a file name into a page title", () => {
	expect(formatSlugTitle("gennaio_2026")).toBe("Gennaio 2026");
});
