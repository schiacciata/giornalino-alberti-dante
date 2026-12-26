import { buildHead } from "@/lib/seo/build-head";
import { info } from "@/locales/it/info";

// The prerender is Italian, so the document head is too.
export const buildContactHead = () =>
	buildHead({
		title: info.contact.title,
		description: info.contact.subtitle,
		path: "/contact",
	});
