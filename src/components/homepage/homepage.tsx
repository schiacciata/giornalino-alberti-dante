import { useTranslation } from "react-i18next";

import { SITE } from "@/config/site";
import { getLatestIssues } from "@/lib/issues/get-latest-issues";

import { LatestIssue } from "./latest-issue";
import { Masthead } from "./masthead";
import { RecentIssues } from "./recent-issues";
import { YearIndex } from "./year-index";

export const Homepage = () => {
	const { t } = useTranslation("home");
	const [latest, ...recent] = getLatestIssues(SITE.homeMaxIssues);

	return (
		<div className="flex flex-col gap-14">
			<Masthead latest={latest} />
			{latest ? (
				<LatestIssue issue={latest} />
			) : (
				<p className="text-muted-foreground text-center">{t("empty")}</p>
			)}
			{recent.length > 0 ? <RecentIssues issues={recent} /> : null}
			{latest ? <YearIndex /> : null}
		</div>
	);
};
