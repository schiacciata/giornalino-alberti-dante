import { describe, expect, test } from "bun:test";

import { detectLocale } from "./detect-locale";

describe("detectLocale", () => {
	test("prefers the stored choice over the browser languages", () => {
		expect(detectLocale({ stored: "it", languages: ["en-US"] })).toBe("it");
		expect(detectLocale({ stored: "en", languages: ["it-IT"] })).toBe("en");
	});

	test("uses the first supported browser language", () => {
		expect(
			detectLocale({ stored: null, languages: ["fr-FR", "en-GB", "it"] })
		).toBe("en");
		expect(detectLocale({ stored: null, languages: ["IT-it", "en"] })).toBe(
			"it"
		);
	});

	test("ignores a stored value that is not a supported locale", () => {
		expect(detectLocale({ stored: "de", languages: ["en"] })).toBe("en");
	});

	test("falls back to Italian", () => {
		expect(detectLocale({ stored: undefined, languages: [] })).toBe("it");
		expect(detectLocale({ stored: null, languages: ["fr", "de-DE"] })).toBe(
			"it"
		);
	});
});
