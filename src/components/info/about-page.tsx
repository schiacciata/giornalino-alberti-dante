import { useTranslation } from "react-i18next";

import { INSTITUTE } from "@/config/institute";

import { InfoPage } from "./info-page";

export const AboutPage = () => {
	const { t } = useTranslation("info");

	return (
		<InfoPage
			links={[{ label: INSTITUTE.url, href: INSTITUTE.url }]}
			sections={[
				{
					title: t("about.newspaper.title"),
					body: t("about.newspaper.body"),
				},
				{
					title: t("about.institute.title"),
					body: t("about.institute.body"),
				},
				{
					title: t("about.reading.title"),
					body: t("about.reading.body"),
				},
			]}
			subtitle={t("about.subtitle")}
			title={t("about.title")}
		/>
	);
};
