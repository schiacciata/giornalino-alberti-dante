/** Fetches pdf.js as soon as a link to an issue is hovered or touched. */
export const preloadPdfViewer = () => {
	if (typeof window !== "undefined") {
		// Not awaited: the page change must not wait for it.
		void import("./pdf-viewer");
	}
};
