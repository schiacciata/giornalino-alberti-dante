import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/info/about-page";
import { buildAboutHead } from "@/components/info/build-about-head";

export const Route = createFileRoute("/about")({
	component: AboutPage,
	head: buildAboutHead,
});
