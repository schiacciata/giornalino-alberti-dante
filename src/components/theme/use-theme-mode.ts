import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useThemeStore } from "@/lib/theme/theme-store";
import { watchThemeChanges } from "@/lib/theme/watch-theme-changes";

export const useThemeMode = () => {
	const { mode, setMode, syncMode } = useThemeStore(
		useShallow((state) => ({
			mode: state.mode,
			setMode: state.setMode,
			syncMode: state.syncMode,
		}))
	);

	// Storage is read after hydration, so the first client render matches the prerender.
	useEffect(() => {
		syncMode();

		return watchThemeChanges(syncMode);
	}, [syncMode]);

	return { mode, setMode };
};
