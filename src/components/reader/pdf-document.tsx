// oxlint-disable-next-line import/default -- Vite's `?url` suffix adds the default export.
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { useState } from "react";
import { Document, pdfjs } from "react-pdf";

import { getBookPageWidth } from "@/lib/book/get-book-page-width";
import { getShownPages } from "@/lib/book/get-shown-pages";
import { SPREAD_MIN_WIDTH } from "@/lib/book/spread-min-width";
import { logger } from "@/lib/logger";
import { getLoadPercent } from "@/lib/reader/get-load-percent";
import { getPdfOptions } from "@/lib/reader/get-pdf-options";

import { FullscreenButton } from "./fullscreen-button";
import { PageBook } from "./page-book";
import { PageSwitcher } from "./page-switcher";
import { PdfError } from "./pdf-error";
import { PdfLoading } from "./pdf-loading";
import { ReaderHint } from "./reader-hint";
import { ReadingProgress } from "./reading-progress";
import { useElementWidth } from "./use-element-width";
import { useFullscreen } from "./use-fullscreen";
import { usePageNavigation } from "./use-page-navigation";
import { usePageRatio } from "./use-page-ratio";
import { useViewportHeight } from "./use-viewport-height";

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
	const { ratio, measurePages } = usePageRatio();
	const { ref, width } = useElementWidth();
	const viewportHeight = useViewportHeight();
	const spread = width !== undefined && width >= SPREAD_MIN_WIDTH;

	const { page, turned, maxTurned, turnBy, goTo } = usePageNavigation(
		pageCount,
		spread
	);

	const fullscreen = useFullscreen();
	const shown = getShownPages(turned, pageCount, spread);

	return (
		<div
			className="bg-background flex flex-col gap-2 data-[fullscreen=true]:justify-center data-[fullscreen=true]:overflow-auto data-[fullscreen=true]:p-4"
			data-fullscreen={fullscreen.isFullscreen}
			ref={fullscreen.ref}
		>
			{pageCount > 0 && <ReadingProgress page={page} pageCount={pageCount} />}
			{/* The desk the book lies on; a turning leaf may rise above it. */}
			<div
				className="overflow-x-clip rounded-lg border p-2 sm:px-6 sm:py-3"
				data-desk
			>
				<div ref={ref}>
					<Document
						error={<PdfError onRetry={onRetry} />}
						externalLinkTarget="_blank"
						file={url}
						loading={<PdfLoading percent={percent} slug={slug} />}
						onLoadError={logLoadError}
						onLoadProgress={({ loaded, total }) => {
							setPercent(getLoadPercent(loaded, total));
						}}
						onLoadSuccess={(pdf) => {
							setPageCount(pdf.numPages);
							measurePages(pdf);
						}}
						onSourceError={logLoadError}
						options={PDF_OPTIONS}
						suspense={false}
					>
						{width !== undefined && pageCount > 0 && (
							<PageBook
								maxTurned={maxTurned}
								onRetry={onRetry}
								onTurn={turnBy}
								pageCount={pageCount}
								ratio={ratio}
								shown={shown}
								slug={slug}
								spread={spread}
								turned={turned}
								width={getBookPageWidth({
									containerWidth: width,
									viewportHeight,
									ratio,
									spread,
								})}
							/>
						)}
					</Document>
				</div>
			</div>
			{pageCount > 0 && <ReaderHint />}
			{pageCount > 0 && (
				<div className="bg-background/90 sticky bottom-3 z-30 mx-auto flex w-full max-w-lg items-center gap-1 rounded-full border px-2 py-1 shadow-lg backdrop-blur">
					<PageSwitcher
						canGoBack={turned > 0}
						canGoForward={turned < maxTurned}
						onGoTo={goTo}
						onTurn={turnBy}
						page={page}
						pageCount={pageCount}
						shown={shown}
					/>
					{fullscreen.isSupported && (
						<FullscreenButton
							isFullscreen={fullscreen.isFullscreen}
							onToggle={fullscreen.handleToggle}
						/>
					)}
				</div>
			)}
		</div>
	);
};
