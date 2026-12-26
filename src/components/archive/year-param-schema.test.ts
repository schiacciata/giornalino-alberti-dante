import { describe, expect, test } from "bun:test";

import { yearParamSchema } from "./year-param-schema";

describe("yearParamSchema", () => {
	test("reads a four-digit year", () => {
		expect(yearParamSchema.parse("2026")).toBe(2026);
	});

	test.each(["", "abc", "2026.0", "2e3", " 2026", "-2026"])(
		"rejects %p",
		(value) => {
			expect(yearParamSchema.safeParse(value).success).toBe(false);
		}
	);
});
