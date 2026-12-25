export const getPdfOptions = (version: string) => {
	const base = `https://unpkg.com/pdfjs-dist@${version}`;

	return {
		cMapUrl: `${base}/cmaps/`,
		standardFontDataUrl: `${base}/standard_fonts/`,
		wasmUrl: `${base}/wasm/`,
	};
};
