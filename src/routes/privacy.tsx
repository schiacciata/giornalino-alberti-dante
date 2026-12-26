import { createFileRoute } from "@tanstack/react-router";

import { buildPrivacyHead } from "@/components/info/build-privacy-head";
import { PrivacyPage } from "@/components/info/privacy-page";

export const Route = createFileRoute("/privacy")({
	component: PrivacyPage,
	head: buildPrivacyHead,
});
