import { create } from "zustand";

import { applyThemeMode } from "./apply-theme-mode";
import { readThemeMode } from "./read-theme-mode";
import type { ThemeMode } from "./theme-mode-schema";
import { writeThemeMode } from "./write-theme-mode";

interface ThemeStore {
	mode: ThemeMode;
	setMode: (mode: ThemeMode) => void;
	/** Re-reads the stored choice and applies it to the document. */
	syncMode: () => void;
}

export const useThemeStore = create<ThemeStore>()((set, get) => ({
	mode: "system",
	setMode: (mode) => {
		writeThemeMode(mode);
		applyThemeMode(mode);
		set({ mode });
	},
	syncMode: () => {
		const mode = readThemeMode() ?? get().mode;
		applyThemeMode(mode);
		set({ mode });
	},
}));
