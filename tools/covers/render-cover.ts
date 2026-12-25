import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { createCanvas } from "@napi-rs/canvas";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const COVER_WIDTH = 600;
const QUALITY = 80;

/** Renders the first page of the PDF at `source` to a WebP file at `target`. */
export const renderCover = async (
	root: string,
	source: string,
	target: string
): Promise<void> => {
	const assets = `${path.join(root, "node_modules", "pdfjs-dist")}/`;

	const task = getDocument({
		data: new Uint8Array(await readFile(source)),
		cMapUrl: `${assets}cmaps/`,
		standardFontDataUrl: `${assets}standard_fonts/`,
		wasmUrl: `${assets}wasm/`,
	});

	try {
		const document = await task.promise;
		const page = await document.getPage(1);
		const { width } = page.getViewport({ scale: 1 });
		const viewport = page.getViewport({ scale: COVER_WIDTH / width });

		const canvas = createCanvas(
			Math.round(viewport.width),
			Math.round(viewport.height)
		);

		await page.render({
			// @ts-expect-error -- pdf.js is typed for the DOM canvas; this one is compatible.
			canvas,
			viewport,
		}).promise;

		await writeFile(target, await canvas.encode("webp", QUALITY));
	} finally {
		await task.destroy();
	}
};
