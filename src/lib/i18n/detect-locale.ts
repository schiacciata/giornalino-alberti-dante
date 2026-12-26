import { DEFAULT_LOCALE } from "./default-locale";
import type { Locale } from "./locale";
import { localeSchema } from "./locale-schema";

interface LocalePreferences {
	/** The choice saved by a previous visit. */
	stored: string | null | undefined;
	/** The browser languages, most preferred first (BCP 47 tags). */
	languages: readonly string[];
}

export const detectLocale = ({
	stored,
	languages,
}: LocalePreferences): Locale => {
	const candidates = [
		stored,
		...languages.map((tag) => tag.split("-")[0]?.toLowerCase()),
	];

	for (const candidate of candidates) {
		const parsed = localeSchema.safeParse(candidate);

		if (parsed.success) {
			return parsed.data;
		}
	}

	return DEFAULT_LOCALE;
};
