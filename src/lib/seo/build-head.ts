import { SITE } from "@/config/site";

const THEME_COLOR = "#ffffff";

export const buildHead = ({
	title,
	description,
}: {
	title?: string;
	description?: string;
}) => {
	const fullTitle =
		title === undefined ? SITE.title : `${title} | ${SITE.title}`;

	const summary = description ?? SITE.description;

	return {
		meta: [
			{ title: fullTitle },
			{ name: "description", content: summary },
			{ name: "theme-color", content: THEME_COLOR },
			{ property: "og:type", content: "website" },
			{ property: "og:site_name", content: SITE.title },
			{ property: "og:title", content: fullTitle },
			{ property: "og:description", content: summary },
			{ name: "twitter:card", content: "summary" },
			{ name: "twitter:title", content: fullTitle },
			{ name: "twitter:description", content: summary },
		],
	};
};
