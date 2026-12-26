import { buildHead } from "@/lib/seo/build-head";
import { buildJsonLd } from "@/lib/seo/build-json-ld";

export const buildHomeHead = () => {
	const { meta, links } = buildHead({ path: "/" });

	return {
		meta: [
			...meta,
			{ name: "keywords", content: "giornalino scolastico, Alberti-Dante" },
		],
		links,
		scripts: [
			{
				type: "application/ld+json",
				children: JSON.stringify(buildJsonLd()),
			},
		],
	};
};
