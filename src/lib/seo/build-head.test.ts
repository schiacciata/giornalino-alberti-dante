import { describe, expect, test } from "bun:test";

import { SITE } from "@/config/site";

import { buildHead } from "./build-head";

describe("buildHead", () => {
	test("suffixes the page title with the site title", () => {
		const { meta } = buildHead({
			title: "Archivio",
			description: "Tutti i numeri",
		});

		const title = `Archivio | ${SITE.title}`;

		expect(meta).toContainEqual({ title });
		expect(meta).toContainEqual({ property: "og:title", content: title });
		expect(meta).toContainEqual({ name: "twitter:title", content: title });
		expect(meta).toContainEqual({
			name: "description",
			content: "Tutti i numeri",
		});
		expect(meta).toContainEqual({
			property: "og:description",
			content: "Tutti i numeri",
		});
	});

	test("links the canonical URL of a page", () => {
		const { links, meta } = buildHead({ path: "/archive" });
		const url = `${SITE.url}/archive`;

		expect(links).toContainEqual({ rel: "canonical", href: url });
		expect(meta).toContainEqual({ property: "og:url", content: url });
	});

	test("keeps error pages out of search results", () => {
		const { meta } = buildHead({ noIndex: true });

		expect(meta).toContainEqual({ name: "robots", content: "noindex" });
	});

	test("uses a small social card for a portrait image", () => {
		const { meta } = buildHead({
			image: { path: "/covers/a.webp" },
		});

		expect(meta).toContainEqual({ name: "twitter:card", content: "summary" });
		expect(meta).toContainEqual({
			property: "og:image",
			content: `${SITE.url}/covers/a.webp`,
		});
	});

	test("falls back to the site title and description", () => {
		const { meta } = buildHead({});

		expect(meta).toContainEqual({ title: SITE.title });
		expect(meta).toContainEqual({
			name: "description",
			content: SITE.description,
		});
		expect(meta).toContainEqual({ name: "theme-color", content: "#ffffff" });
	});
});
