import { buildHead } from "@/lib/seo/build-head";
import { info } from "@/locales/it/info";

// The prerender is Italian, so the document head is too.
export const buildAboutHead = () =>
	buildHead({
		title: info.about.title,
		description: info.about.subtitle,
		path: "/about",
	});
