import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

export const FooterLinks = () => {
	const { t } = useTranslation("common");

	return (
		<ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
			<li>
				<Link className="hover:text-brand" to="/">
					{t("nav.home")}
				</Link>
			</li>
			<li>
				<Link className="hover:text-brand" to="/archive">
					{t("nav.archive")}
				</Link>
			</li>
			<li>
				<Link className="hover:text-brand" to="/about">
					{t("footerNav.about")}
				</Link>
			</li>
			<li>
				<Link className="hover:text-brand" to="/contact">
					{t("footerNav.contact")}
				</Link>
			</li>
			<li>
				<Link className="hover:text-brand" to="/privacy">
					{t("footerNav.privacy")}
				</Link>
			</li>
		</ul>
	);
};
