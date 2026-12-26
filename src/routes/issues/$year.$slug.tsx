import { createFileRoute } from "@tanstack/react-router";

import { preloadPdfViewer } from "@/components/reader/preload-pdf-viewer";
import { ReaderScreen } from "@/components/reader/reader-screen";
import { buildReaderHead } from "@/lib/reader/build-reader-head";

export const Route = createFileRoute("/issues/$year/$slug")({
	component: ReaderScreen,
	head: ({ params }) => buildReaderHead(params),
	loader: preloadPdfViewer,
});
