import { buildHead } from "@/lib/seo/build-head";
import { info } from "@/locales/it/info";

// The prerender is Italian, so the document head is too.
export const buildPrivacyHead = () =>
	buildHead({
		title: info.privacy.title,
		description: info.privacy.subtitle,
		path: "/privacy",
	});
