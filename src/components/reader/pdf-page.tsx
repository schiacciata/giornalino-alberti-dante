import { useTranslation } from "react-i18next";
import { Page } from "react-pdf";

import { IssueCover } from "@/components/issue/issue-cover";

import { PdfError } from "./pdf-error";

// Sharper than this is invisible, and costs three canvases of memory.
const PIXEL_RATIO = Math.min(globalThis.devicePixelRatio || 1, 2);

interface PdfPageProps {
	page: number;
	width: number;
	slug: string;
	/** Only the page being read has selectable text and clickable links. */
	current: boolean;
	onRetry: () => void;
}

export const PdfPage = ({
	page,
	width,
	slug,
	current,
	onRetry,
}: PdfPageProps) => {
	const { t } = useTranslation("reader");

	return (
		<Page
			devicePixelRatio={PIXEL_RATIO}
			error={<PdfError onRetry={onRetry} />}
			loading={
				page === 1 ? (
					<IssueCover priority slug={slug} />
				) : (
					<p className="py-12 text-center text-sm">{t("loadingPage")}</p>
				)
			}
			pageNumber={page}
			renderAnnotationLayer={current}
			renderTextLayer={current}
			width={width}
		/>
	);
};
