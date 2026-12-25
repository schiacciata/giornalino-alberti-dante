import { startTransition, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { I18nextProvider } from "react-i18next";

import { createI18n } from "@/lib/i18n/create-i18n";
import { DEFAULT_LOCALE } from "@/lib/i18n/default-locale";
import { detectLocale } from "@/lib/i18n/detect-locale";
import { readStoredLocale } from "@/lib/i18n/read-stored-locale";

export const I18nProvider = ({ children }: { children: ReactNode }) => {
	const [i18n, setI18n] = useState(() => createI18n(DEFAULT_LOCALE));

	// The page is prerendered in Italian. The visitor's language arrives as a new
	// instance inside a transition: React then hydrates the route's Suspense
	// boundary with the Italian one first, and only afterwards switches.
	// `changeLanguage` here would update synchronously and mismatch the markup.
	useEffect(() => {
		const locale = detectLocale({
			stored: readStoredLocale(),
			languages: navigator.languages,
		});

		if (locale !== DEFAULT_LOCALE) {
			startTransition(() => {
				setI18n(createI18n(locale));
			});
		}
	}, []);

	useEffect(() => {
		const syncDocumentLanguage = (language: string) => {
			document.documentElement.lang = language;
		};

		syncDocumentLanguage(i18n.language);
		i18n.on("languageChanged", syncDocumentLanguage);

		return () => {
			i18n.off("languageChanged", syncDocumentLanguage);
		};
	}, [i18n]);

	return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
};
