import { useTranslation } from "react-i18next";

import { MAIN_CONTENT_ID } from "./main-content-id";

export const SkipLink = () => {
	const { t } = useTranslation("common");

	return (
		<a
			className="sr-only rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
			href={`#${MAIN_CONTENT_ID}`}
		>
			{t("skipToContent")}
		</a>
	);
};
