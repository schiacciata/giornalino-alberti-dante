import type { ThemeMode } from "./theme-mode-schema";

export const resolveIsDark = (mode: ThemeMode, prefersDark: boolean): boolean =>
	mode === "dark" || (mode === "system" && prefersDark);
