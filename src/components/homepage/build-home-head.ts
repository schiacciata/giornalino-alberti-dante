import { SITE } from "@/config/site";
import { buildHead } from "@/lib/seo/build-head";
import { buildJsonLd } from "@/lib/seo/build-json-ld";

export const buildHomeHead = () => {
	const head = buildHead({
		fullTitle: `${SITE.title} · Giornalino scolastico di Firenze`,
		description:
			"Archivio online del giornalino scolastico dell'istituto Alberti-Dante di Firenze: sfoglia ogni numero nel browser o scaricalo in PDF.",
		path: "/",
		jsonLd: buildJsonLd(),
	});

	return {
		...head,
		meta: [
			...head.meta,
			{ name: "keywords", content: "giornalino scolastico, Alberti-Dante" },
		],
	};
};
