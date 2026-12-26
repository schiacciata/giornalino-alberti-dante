import { DARK_SCHEME_QUERY } from "./dark-scheme-query";

/** Calls back when the system scheme changes or another tab changes storage. */
export const watchThemeChanges = (onChange: () => void): (() => void) => {
	const query = window.matchMedia(DARK_SCHEME_QUERY);
	query.addEventListener("change", onChange);
	window.addEventListener("storage", onChange);

	return () => {
		query.removeEventListener("change", onChange);
		window.removeEventListener("storage", onChange);
	};
};
