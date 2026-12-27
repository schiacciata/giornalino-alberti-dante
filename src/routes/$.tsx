import { createFileRoute } from "@tanstack/react-router";

import { NotFound } from "@/components/not-found/not-found";
import { NOT_FOUND_TEXTS } from "@/components/not-found/not-found-texts";
import { buildHead } from "@/lib/seo/build-head";

// Catches unknown URLs, so the client renders the same tree as the 404.html shell.
export const Route = createFileRoute("/$")({
	head: () =>
		buildHead({ title: NOT_FOUND_TEXTS.it.notFoundTitle, noIndex: true }),
	component: NotFound,
});
