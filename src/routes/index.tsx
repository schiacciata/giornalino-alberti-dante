import { createFileRoute } from "@tanstack/react-router";

import { buildHomeHead } from "@/components/homepage/build-home-head";
import { Homepage } from "@/components/homepage/homepage";

export const Route = createFileRoute("/")({
	component: Homepage,
	head: buildHomeHead,
});
