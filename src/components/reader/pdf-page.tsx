import { useTranslation } from "react-i18next";
import { Page } from "react-pdf";

import { PdfError } from "./pdf-error";

interface PdfPageProps {
	page: number;
	width: number;
	onRetry: () => void;
}

export const PdfPage = ({ page, width, onRetry }: PdfPageProps) => {
	const { t } = useTranslation("reader");

	return (
		<Page
			className="motion-safe:animate-in motion-safe:fade-in"
			key={page}
			error={<PdfError onRetry={onRetry} />}
			loading={<p className="py-12 text-center text-sm">{t("loadingPage")}</p>}
			pageNumber={page}
			width={width}
		/>
	);
};
