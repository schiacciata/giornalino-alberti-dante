import { SITE } from "@/config/site";

/** The trail from the home page down to the current one. */
export const buildBreadcrumbs = (
	trail: readonly { name: string; path: string }[]
) => ({
	"@type": "BreadcrumbList",
	itemListElement: [{ name: SITE.title, path: "/" }, ...trail].map(
		({ name, path }, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name,
			item: new URL(path, SITE.url).href,
		})
	),
});
