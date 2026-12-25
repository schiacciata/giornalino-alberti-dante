import { DARK_SCHEME_QUERY } from "@/lib/theme/dark-scheme-query";
import { THEME_STORAGE_KEY } from "@/lib/theme/theme-storage-key";

/**
 * Inlined in the document head, so it cannot import anything at run time.
 * It repeats `readThemeMode` and `applyThemeMode` in plain JavaScript.
 */
export const THEME_SCRIPT = `(function () {
	var mode = null;
	try {
		mode = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
	} catch (error) {}
	var isDark = mode === "dark" || (mode !== "light" && matchMedia(${JSON.stringify(DARK_SCHEME_QUERY)}).matches);
	var root = document.documentElement;
	root.classList.toggle("dark", isDark);
	root.style.colorScheme = isDark ? "dark" : "light";
})();`;
