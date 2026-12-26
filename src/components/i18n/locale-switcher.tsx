import { LanguagesIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Locale } from "@/lib/i18n/locale";
import { LOCALES } from "@/lib/i18n/locales";
import { storeLocale } from "@/lib/i18n/store-locale";

export const LocaleSwitcher = () => {
	const { t, i18n } = useTranslation("common");

	const selectLocale = (locale: Locale) => {
		storeLocale(locale);
		void i18n.changeLanguage(locale);
	};

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				render={
					<Button variant="ghost" size="icon" aria-label={t("locale.toggle")} />
				}
			>
				<LanguagesIcon aria-hidden />
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="w-auto">
				<DropdownMenuRadioGroup
					value={i18n.resolvedLanguage}
					onValueChange={selectLocale}
				>
					{LOCALES.map((locale) => (
						<DropdownMenuRadioItem
							key={locale}
							value={locale}
							lang={locale}
							closeOnClick
						>
							{t(`locale.${locale}`)}
						</DropdownMenuRadioItem>
					))}
				</DropdownMenuRadioGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	);
};
