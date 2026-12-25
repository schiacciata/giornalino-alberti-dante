import { createFileRoute } from "@tanstack/react-router";

import { NotFound } from "@/components/not-found/not-found";
import { NOT_FOUND_TEXTS } from "@/components/not-found/not-found-texts";
import { buildHead } from "@/lib/seo/build-head";

// Prerendered to 404.html, which Cloudflare serves for unknown URLs.
export const Route = createFileRoute("/404")({
	head: () => buildHead({ title: NOT_FOUND_TEXTS.it.notFoundTitle }),
	component: NotFound,
});
