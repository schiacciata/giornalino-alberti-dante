import { useTranslation } from "react-i18next";

import { INSTITUTE } from "@/config/institute";
import { LINKS } from "@/config/links";

import { InfoPage } from "./info-page";

export const ContactPage = () => {
	const { t } = useTranslation("info");

	return (
		<InfoPage
			links={[
				{ label: INSTITUTE.email, href: `mailto:${INSTITUTE.email}` },
				{
					label: INSTITUTE.certifiedEmail,
					href: `mailto:${INSTITUTE.certifiedEmail}`,
				},
				{
					label: INSTITUTE.phone,
					href: `tel:${INSTITUTE.phone.replaceAll(" ", "")}`,
				},
				{ label: LINKS.issues, href: LINKS.issues },
			]}
			sections={[
				{
					title: t("contact.institute.title"),
					body: t("contact.institute.body"),
				},
				{
					title: t("contact.website.title"),
					body: t("contact.website.body"),
				},
				{
					title: t("contact.issues.title"),
					body: t("contact.issues.body"),
				},
			]}
			subtitle={t("contact.subtitle")}
			title={t("contact.title")}
		/>
	);
};
