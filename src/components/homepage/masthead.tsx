import { useTranslation } from "react-i18next";

import { SITE } from "@/config/site";

export const Masthead = () => {
	const { t } = useTranslation("home");

	return (
		<header className="border-foreground flex flex-col items-center gap-3 border-b-4 border-double pb-8 text-center">
			<p className="text-brand text-xs font-semibold tracking-widest uppercase">
				{t("welcome")}
			</p>
			<h1 className="font-serif text-4xl leading-none font-bold tracking-tight text-balance sm:text-6xl">
				{SITE.title}
			</h1>
			<p className="text-muted-foreground max-w-xl font-serif text-lg italic">
				{t("description")}
			</p>
		</header>
	);
};
