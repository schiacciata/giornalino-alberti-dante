import { MoonIcon, SunIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { themeModeSchema } from "@/lib/theme/theme-mode-schema";

import { THEME_OPTIONS } from "./theme-options";
import { useThemeMode } from "./use-theme-mode";

export const ThemeToggle = () => {
	const { t } = useTranslation("common");
	const { mode, setMode } = useThemeMode();

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				render={
					<Button aria-label={t("theme.toggle")} size="icon" variant="ghost" />
				}
			>
				{/* Swapped by CSS, so the icon is right before React knows the theme. */}
				<SunIcon className="dark:hidden" />
				<MoonIcon className="hidden dark:block" />
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="w-auto min-w-40">
				<DropdownMenuRadioGroup
					onValueChange={(value) => {
						setMode(themeModeSchema.parse(value));
					}}
					value={mode}
				>
					{THEME_OPTIONS.map(({ mode: option, labelKey, icon: Icon }) => (
						<DropdownMenuRadioItem closeOnClick key={option} value={option}>
							<Icon />
							{t(labelKey)}
						</DropdownMenuRadioItem>
					))}
				</DropdownMenuRadioGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	);
};
