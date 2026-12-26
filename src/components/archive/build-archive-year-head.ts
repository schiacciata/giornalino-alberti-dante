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

	return buildHead({
		path: parsed.success ? `/archive/${parsed.data}` : undefined,
		title: parsed.success ? `${archive.title} ${parsed.data}` : archive.title,
	});
};
