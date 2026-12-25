import { lazy, Suspense } from "react";

import { PdfLoading } from "./pdf-loading";
import { useIsClient } from "./use-is-client";

const LazyPdfViewer = lazy(async () => {
	const { PdfViewer } = await import("./pdf-viewer");

	return { default: PdfViewer };
});

export const ClientPdfViewer = ({ url }: { url: string }) => {
	const isClient = useIsClient();

	if (!isClient) {
		return <PdfLoading />;
	}

	return (
		<Suspense fallback={<PdfLoading />}>
			<LazyPdfViewer url={url} />
		</Suspense>
	);
};
