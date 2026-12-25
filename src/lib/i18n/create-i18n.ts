import { createInstance } from "i18next";

import { DEFAULT_LOCALE } from "./default-locale";
import { DEFAULT_NAMESPACE } from "./default-namespace";
import type { Locale } from "./locale";
import { LOCALES } from "./locales";
import { resources } from "./resources";

export const createI18n = (locale: Locale) => {
	const i18n = createInstance();
	// The resources are bundled, so this initialises synchronously and the first render is translated.
	void i18n.init({
		resources,
		lng: locale,
		fallbackLng: DEFAULT_LOCALE,
		supportedLngs: [...LOCALES],
		defaultNS: DEFAULT_NAMESPACE,
		initAsync: false,
		interpolation: { escapeValue: false },
	});

	return i18n;
};
