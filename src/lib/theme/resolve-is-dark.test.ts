import { describe, expect, test } from "bun:test";

import { resolveIsDark } from "./resolve-is-dark";

describe("resolveIsDark", () => {
	test("uses the system preference only in system mode", () => {
		expect(resolveIsDark("system", true)).toBe(true);
		expect(resolveIsDark("system", false)).toBe(false);
		expect(resolveIsDark("light", true)).toBe(false);
		expect(resolveIsDark("dark", false)).toBe(true);
	});
});
