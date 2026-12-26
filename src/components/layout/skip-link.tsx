import { useTranslation } from "react-i18next";

import { MAIN_CONTENT_ID } from "./main-content-id";

export const SkipLink = () => {
	const { t } = useTranslation("common");

	return (
		<a
			className="bg-primary text-primary-foreground sr-only rounded-lg px-4 py-2 text-sm font-medium focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
			href={`#${MAIN_CONTENT_ID}`}
		>
			{t("skipToContent")}
		</a>
	);
};
