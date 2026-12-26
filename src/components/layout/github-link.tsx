import { cn } from "cn";
import { useTranslation } from "react-i18next";

import { buttonVariants } from "@/components/ui/button";
import { LINKS } from "@/config/links";

import { GithubIcon } from "./github-icon";

export const GithubLink = () => {
	const { t } = useTranslation("common");

	return (
		<a
			aria-label={t("github")}
			className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
			href={LINKS.github}
			rel="noreferrer"
			target="_blank"
		>
			<GithubIcon className="size-4" />
		</a>
	);
};
