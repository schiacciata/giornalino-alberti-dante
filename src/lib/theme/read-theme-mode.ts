import { themeModeSchema } from "./theme-mode-schema";
import type { ThemeMode } from "./theme-mode-schema";
import { THEME_STORAGE_KEY } from "./theme-storage-key";

/** `undefined` means storage cannot be read, `system` that nothing valid is stored. */
export const readThemeMode = (): ThemeMode | undefined => {
	try {
		const stored = localStorage.getItem(THEME_STORAGE_KEY);

		const parsed = themeModeSchema.safeParse(stored);

		return parsed.success ? parsed.data : "system";
	} catch {
		return undefined;
	}
};
