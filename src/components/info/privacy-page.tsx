import { useTranslation } from "react-i18next";

import { InfoPage } from "./info-page";

export const PrivacyPage = () => {
	const { t } = useTranslation("info");

	return (
		<InfoPage
			links={[
				{
					label: "GitHub Privacy Statement",
					href: "https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement",
				},
				{
					label: "Cloudflare Privacy Policy",
					href: "https://www.cloudflare.com/privacypolicy/",
				},
				{ label: "unpkg", href: "https://unpkg.com" },
			]}
			sections={[
				{
					title: t("privacy.data.title"),
					body: t("privacy.data.body"),
				},
				{
					title: t("privacy.storage.title"),
					body: t("privacy.storage.body"),
				},
				{
					title: t("privacy.services.title"),
					body: t("privacy.services.body"),
				},
			]}
			subtitle={t("privacy.subtitle")}
			title={t("privacy.title")}
		/>
	);
};
