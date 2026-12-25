import { useTranslation } from "react-i18next";

import { NOT_FOUND_TEXTS } from "./not-found-texts";

export const useNotFoundTexts = () => {
	const { i18n } = useTranslation();

	return i18n.language?.startsWith("en")
		? NOT_FOUND_TEXTS.en
		: NOT_FOUND_TEXTS.it;
};
