import { cn } from "cn";
import { HeartIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { buttonVariants } from "@/components/ui/button";
import { LINKS } from "@/config/links";

export const SiteFooter = () => {
	const { t } = useTranslation("common");

	return (
		<footer className="border-t">
			<div className="mx-auto flex w-full max-w-5xl justify-center px-4 py-8">
				<a
					className={cn(buttonVariants({ variant: "link" }))}
					href={LINKS.github}
					rel="noreferrer"
					target="_blank"
				>
					{t("footer.builtWith")}
					<HeartIcon
						aria-hidden="true"
						className="fill-destructive text-destructive"
					/>
					<span className="sr-only">{t("footer.love")}</span>
				</a>
			</div>
		</footer>
	);
};
