import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { NAV_LINK_CLASS_NAME } from "./nav-link-class-name";

export const HeaderNav = () => {
	const { t } = useTranslation("common");

	return (
		<nav aria-label={t("nav.label")}>
			<ul className="flex gap-6">
				<li>
					<Link
						activeOptions={{ exact: true }}
						className={NAV_LINK_CLASS_NAME}
						to="/"
					>
						{t("nav.home")}
					</Link>
				</li>
				<li>
					<Link className={NAV_LINK_CLASS_NAME} to="/archive">
						{t("nav.archive")}
					</Link>
				</li>
			</ul>
		</nav>
	);
};
