import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

export const FooterLinks = () => {
	const { t } = useTranslation("common");

	return (
		<ul className="flex justify-center gap-6 text-sm">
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
		</ul>
	);
};
