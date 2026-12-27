import { useTranslation } from "react-i18next";

import { INSTITUTE } from "@/config/institute";
import { SITE } from "@/config/site";
import type { Issue } from "@/types/issue";

import { Dateline } from "./dateline";

export const Masthead = ({ latest }: { latest: Issue | undefined }) => {
	const { t } = useTranslation("home");

	return (
		// Not a <header>: text extractors drop those, and this is the page's content.
		<div className="flex flex-col gap-4 text-center">
			<p className="text-brand text-xs font-semibold tracking-widest uppercase">
				{`${INSTITUTE.name} · ${INSTITUTE.city}`}
			</p>
			<h1 className="font-serif text-5xl leading-none font-bold tracking-tight text-balance sm:text-7xl lg:text-8xl">
				{SITE.title}
			</h1>
			<p className="text-muted-foreground mx-auto max-w-xl font-serif text-lg italic">
				{t("description")}
			</p>
			<p className="mx-auto max-w-2xl text-sm text-pretty">{t("about")}</p>
			{latest ? <Dateline latest={latest} /> : null}
		</div>
	);
};
