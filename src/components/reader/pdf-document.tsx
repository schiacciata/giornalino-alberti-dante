// oxlint-disable-next-line import/default -- Vite's `?url` suffix adds the default export.
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { useState } from "react";
import { Document, pdfjs } from "react-pdf";

import { logger } from "@/lib/logger";
import { getLoadPercent } from "@/lib/reader/get-load-percent";
import { getPageWidth } from "@/lib/reader/get-page-width";
import { getPdfOptions } from "@/lib/reader/get-pdf-options";

import { PageBook } from "./page-book";
import { PageSwitcher } from "./page-switcher";
import { PdfError } from "./pdf-error";
import { PdfLoading } from "./pdf-loading";
import { ReadingProgress } from "./reading-progress";
import { useElementWidth } from "./use-element-width";
import { usePageNavigation } from "./use-page-navigation";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import "@/styles/pdf.css";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

const PDF_OPTIONS = getPdfOptions(pdfjs.version);

const logLoadError = (error: Error) => {
	logger.error("PDF failed to load", error);
};

export const PdfDocument = ({
	url,
	slug,
	onRetry,
}: {
	url: string;
	slug: string;
	onRetry: () => void;
}) => {
	const [pageCount, setPageCount] = useState(0);
	const [percent, setPercent] = useState<number>();
	const { page, goBy } = usePageNavigation(pageCount);
	const { ref, width } = useElementWidth();

	return (
		<div className="flex flex-col gap-4" ref={ref}>
			{pageCount > 0 && <ReadingProgress page={page} pageCount={pageCount} />}
			<Document
				error={<PdfError onRetry={onRetry} />}
				externalLinkTarget="_blank"
				file={url}
				loading={<PdfLoading percent={percent} slug={slug} />}
				onLoadError={logLoadError}
				onLoadProgress={({ loaded, total }) => {
					setPercent(getLoadPercent(loaded, total));
				}}
				onLoadSuccess={({ numPages }) => {
					setPageCount(numPages);
				}}
				onSourceError={logLoadError}
				options={PDF_OPTIONS}
				suspense={false}
			>
				{width !== undefined && (
					<PageBook
						onRetry={onRetry}
						onStep={goBy}
						page={page}
						pageCount={pageCount}
						slug={slug}
						width={getPageWidth(width)}
					/>
				)}
			</Document>
			{pageCount > 0 && (
				<div className="bg-background/90 sticky bottom-4 z-30 self-center rounded-full border px-2 py-1 shadow-lg backdrop-blur">
					<PageSwitcher onStep={goBy} page={page} pageCount={pageCount} />
				</div>
			)}
		</div>
	);
};
