import { DARK_SCHEME_QUERY } from "./dark-scheme-query";
import { resolveIsDark } from "./resolve-is-dark";
import type { ThemeMode } from "./theme-mode-schema";

export const applyThemeMode = (mode: ThemeMode): void => {
	if (typeof window === "undefined") {
		return;
	}

	const isDark = resolveIsDark(
		mode,
		window.matchMedia(DARK_SCHEME_QUERY).matches
	);

	const root = document.documentElement;

	root.classList.toggle("dark", isDark);
	root.style.colorScheme = isDark ? "dark" : "light";
};
