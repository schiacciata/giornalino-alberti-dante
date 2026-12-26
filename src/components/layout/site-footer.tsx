import { HeartIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { InstituteBlock } from "@/components/institute/institute-block";
import { LINKS } from "@/config/links";
import { SITE } from "@/config/site";

import { FooterLinks } from "./footer-links";

export const SiteFooter = () => {
	const { t } = useTranslation("common");

	return (
		<footer className="mx-auto mt-12 w-full max-w-5xl px-4">
			<div className="border-foreground flex flex-col items-center gap-4 border-t-4 border-double py-10 text-center">
				<p className="font-serif text-2xl font-bold">{SITE.title}</p>
				<p className="text-muted-foreground font-serif italic">
					{t("footer.tagline")}
				</p>
				<InstituteBlock />
				<FooterLinks />
				<a
					className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-xs"
					href={LINKS.github}
					rel="noreferrer"
					target="_blank"
				>
					{t("footer.builtWith")}
					<HeartIcon
						aria-hidden="true"
						className="fill-brand text-brand size-3"
					/>
					<span className="sr-only">{t("footer.love")}</span>
				</a>
			</div>
		</footer>
	);
};
