import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";

export const THEME_OPTIONS = [
	{ mode: "light", labelKey: "theme.light", icon: SunIcon },
	{ mode: "dark", labelKey: "theme.dark", icon: MoonIcon },
	{ mode: "system", labelKey: "theme.system", icon: MonitorIcon },
] as const;
