import type { ThemeMode } from "./theme-mode-schema";
import { THEME_STORAGE_KEY } from "./theme-storage-key";

export const writeThemeMode = (mode: ThemeMode): void => {
	try {
		localStorage.setItem(THEME_STORAGE_KEY, mode);
	} catch {
		// Storage is blocked or full: the choice lasts until the page is closed.
	}
};
