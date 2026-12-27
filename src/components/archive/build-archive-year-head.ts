import { buildBreadcrumbs } from "@/lib/seo/build-breadcrumbs";
import { buildHead } from "@/lib/seo/build-head";
import { archive } from "@/locales/it/archive";

import { yearParamSchema } from "./year-param-schema";

// The prerender is Italian, so the document title is too.
export const buildArchiveYearHead = ({
	params,
}: {
	params: { year: string };
}) => {
	const parsed = yearParamSchema.safeParse(params.year);

	if (!parsed.success) {
		return buildHead({ title: archive.title, noIndex: true });
	}

	const year = parsed.data;
	const path = `/archive/${year}`;

	return buildHead({
		title: `${archive.title} ${year}`,
		description: `I numeri del ${year} del giornalino scolastico Alberti-Dante di Firenze, da leggere online o scaricare in PDF.`,
		path,
		jsonLd: {
			"@context": "https://schema.org",
			...buildBreadcrumbs([
				{ name: archive.title, path: "/archive" },
				{ name: `${year}`, path },
			]),
		},
	});
};
