import { LOCALE_STORAGE_KEY } from "./locale-storage-key";

export const readStoredLocale = (): string | null => {
	try {
		return localStorage.getItem(LOCALE_STORAGE_KEY);
	} catch {
		// Storage is missing during prerender and can be blocked by the browser.
		return null;
	}
};
