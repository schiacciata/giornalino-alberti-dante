import { INSTITUTE } from "@/config/institute";
import { SITE } from "@/config/site";

import type { HeadImage } from "./head-image";

const THEME_COLOR = "#ffffff";

/** Wider than this ratio, an image fills a large social card. */
const LANDSCAPE_RATIO = 1.5;

export const buildHead = ({
	title,
	fullTitle,
	description,
	path,
	image = INSTITUTE.socialImage,
	noIndex = false,
	jsonLd,
}: {
	title?: string | undefined;
	/** The whole document title, when the site name must not be appended. */
	fullTitle?: string | undefined;
	description?: string | undefined;
	/** The page's own path, for its canonical URL. */
	path?: string | undefined;
	image?: HeadImage | undefined;
	noIndex?: boolean | undefined;
	jsonLd?: object | undefined;
}) => {
	const documentTitle =
		fullTitle ??
		(title === undefined ? SITE.title : `${title} | ${SITE.title}`);

	const summary = description ?? SITE.description;
	const url = path === undefined ? undefined : new URL(path, SITE.url).href;
	const imageUrl = new URL(image.path, SITE.url).href;
	const imageAlt = title ?? SITE.title;
	const { size } = image;

	const isLandscape =
		size !== undefined && size.width / size.height >= LANDSCAPE_RATIO;

	return {
		meta: [
			{ title: documentTitle },
			{ name: "description", content: summary },
			{ name: "author", content: INSTITUTE.name },
			{
				name: "robots",
				content: noIndex ? "noindex" : "index, follow, max-image-preview:large",
			},
			{ name: "theme-color", content: THEME_COLOR },
			{ property: "og:type", content: "website" },
			{ property: "og:locale", content: "it_IT" },
			{ property: "og:site_name", content: SITE.title },
			{ property: "og:title", content: documentTitle },
			{ property: "og:description", content: summary },
			{ property: "og:image", content: imageUrl },
			...(size === undefined
				? []
				: [
						{ property: "og:image:width", content: String(size.width) },
						{ property: "og:image:height", content: String(size.height) },
					]),
			{ property: "og:image:alt", content: imageAlt },
			...(url === undefined ? [] : [{ property: "og:url", content: url }]),
			{
				name: "twitter:card",
				content: isLandscape ? "summary_large_image" : "summary",
			},
			{ name: "twitter:title", content: documentTitle },
			{ name: "twitter:description", content: summary },
			{ name: "twitter:image", content: imageUrl },
			{ name: "twitter:image:alt", content: imageAlt },
		],
		links: url === undefined ? [] : [{ rel: "canonical", href: url }],
		scripts:
			jsonLd === undefined
				? []
				: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
	};
};
