import { useState } from "react";

import { PdfDocument } from "./pdf-document";

/** Client only: importing this module loads pdf.js, which needs the DOM. */
export const PdfViewer = ({ url }: { url: string }) => {
	const [attempt, setAttempt] = useState(0);

	const retry = () => {
		setAttempt((value) => value + 1);
	};

	return <PdfDocument key={attempt} onRetry={retry} url={url} />;
};
