import { createFileRoute } from "@tanstack/react-router";

import { buildContactHead } from "@/components/info/build-contact-head";
import { ContactPage } from "@/components/info/contact-page";

export const Route = createFileRoute("/contact")({
	component: ContactPage,
	head: buildContactHead,
});
