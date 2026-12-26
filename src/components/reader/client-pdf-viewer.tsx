import { lazy, Suspense } from "react";

import { PdfLoading } from "./pdf-loading";
import { useIsClient } from "./use-is-client";

const LazyPdfViewer = lazy(async () => {
	const { PdfViewer } = await import("./pdf-viewer");

	return { default: PdfViewer };
});

export const ClientPdfViewer = ({
	url,
	slug,
}: {
	url: string;
	slug: string;
}) => {
	const isClient = useIsClient();

	if (!isClient) {
		return <PdfLoading slug={slug} />;
	}

	return (
		<Suspense fallback={<PdfLoading slug={slug} />}>
			<LazyPdfViewer slug={slug} url={url} />
		</Suspense>
	);
};
