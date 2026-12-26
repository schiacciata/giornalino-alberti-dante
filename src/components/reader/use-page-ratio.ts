import { useState } from "react";
import type { pdfjs } from "react-pdf";

import { logger } from "@/lib/logger";

// A4, until the first page says otherwise.
const DEFAULT_RATIO = 210 / 297;

/** Width over height of the issue's pages, taken from the first one. */
export const usePageRatio = () => {
	const [ratio, setRatio] = useState(DEFAULT_RATIO);

	const measure = async (pdf: pdfjs.PDFDocumentProxy) => {
		try {
			const first = await pdf.getPage(1);
			const { width, height } = first.getViewport({ scale: 1 });

			setRatio(width / height);
		} catch (error) {
			logger.error("First page could not be measured", error);
		}
	};

	const measurePages = (pdf: pdfjs.PDFDocumentProxy) => {
		void measure(pdf);
	};

	return { ratio, measurePages };
};
