import { useTranslation } from "react-i18next";

export const ReaderHint = () => {
	const { t } = useTranslation("reader");

	return (
		<p className="text-muted-foreground text-center text-xs">{t("hint")}</p>
	);
};
