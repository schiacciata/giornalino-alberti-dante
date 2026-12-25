import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { I18nextProvider } from "react-i18next";

import { createI18n } from "@/lib/i18n/create-i18n";
import { detectLocale } from "@/lib/i18n/detect-locale";
import { readStoredLocale } from "@/lib/i18n/read-stored-locale";

export const I18nProvider = ({ children }: { children: ReactNode }) => {
	// oxlint-disable-next-line react/hook-use-state -- the instance is created once and never replaced
	const [i18n] = useState(createI18n);

	// The page is prerendered in Italian: the visitor's language is applied only
	// after hydration, so the first client render matches the server markup.
	useEffect(() => {
		const syncDocumentLanguage = (language: string) => {
			document.documentElement.lang = language;
		};

		i18n.on("languageChanged", syncDocumentLanguage);
		void i18n.changeLanguage(
			detectLocale({
				stored: readStoredLocale(),
				languages: navigator.languages,
			})
		);

		return () => {
			i18n.off("languageChanged", syncDocumentLanguage);
		};
	}, [i18n]);

	return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
};
