import { Link } from "@tanstack/react-router";
import { ChevronRightIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { IssueGrid } from "@/components/issue/issue-grid";
import { buttonVariants } from "@/components/ui/button";
import { SITE } from "@/config/site";
import { getLatestIssues } from "@/lib/issues/get-latest-issues";

export const Homepage = () => {
	const { t } = useTranslation("home");
	const issues = getLatestIssues(SITE.homeMaxIssues);

	return (
		<section className="flex w-full flex-col items-start gap-6">
			<div className="flex max-w-2xl flex-col gap-2">
				<h1 className="text-3xl leading-tight font-extrabold tracking-tighter md:text-4xl">
					{t("welcome")}
				</h1>
				<p className="text-muted-foreground text-lg">{t("description")}</p>
			</div>
			{issues.length > 0 ? (
				<IssueGrid issues={issues} />
			) : (
				<p className="text-muted-foreground">{t("empty")}</p>
			)}
			<Link className={buttonVariants({ variant: "link" })} to="/archive">
				{t("browseArchive")}
				<ChevronRightIcon aria-hidden="true" />
			</Link>
		</section>
	);
};
