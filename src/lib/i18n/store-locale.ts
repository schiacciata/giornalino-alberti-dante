import type { Locale } from "./locale";
import { LOCALE_STORAGE_KEY } from "./locale-storage-key";

export const storeLocale = (locale: Locale): void => {
	try {
		localStorage.setItem(LOCALE_STORAGE_KEY, locale);
	} catch {
		// Storage can be blocked or full: the choice then lasts for this visit only.
	}
};
