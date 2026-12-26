import { INSTITUTE } from "@/config/institute";
import { SITE } from "@/config/site";

const THEME_COLOR = "#ffffff";

export const buildHead = ({
	title,
	description,
	path,
}: {
	title?: string | undefined;
	description?: string | undefined;
	/** The page's own path, for its canonical URL. */
	path?: string | undefined;
}) => {
	const fullTitle =
		title === undefined ? SITE.title : `${title} | ${SITE.title}`;

	const summary = description ?? SITE.description;
	const url = path === undefined ? undefined : new URL(path, SITE.url).href;

	return {
		meta: [
			{ title: fullTitle },
			{ name: "description", content: summary },
			{ name: "theme-color", content: THEME_COLOR },
			{ property: "og:type", content: "website" },
			{ property: "og:site_name", content: SITE.title },
			{ property: "og:title", content: fullTitle },
			{ property: "og:description", content: summary },
			{
				property: "og:image",
				content: new URL(INSTITUTE.socialImage, SITE.url).href,
			},
			...(url === undefined ? [] : [{ property: "og:url", content: url }]),
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: fullTitle },
			{ name: "twitter:description", content: summary },
		],
		links: url === undefined ? [] : [{ rel: "canonical", href: url }],
	};
};
