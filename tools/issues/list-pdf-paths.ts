import { readdir } from "node:fs/promises";
import path from "node:path";

/** Paths, relative to `root` and with forward slashes, of every non-hidden file under `pdfs/`. */
export const listPdfPaths = async (root: string): Promise<string[]> => {
	const entries = await readdir(path.join(root, "pdfs"), {
		recursive: true,
		withFileTypes: true,
	});

	return entries
		.filter((entry) => !(entry.isDirectory() || entry.name.startsWith(".")))
		.map((entry) =>
			path
				.relative(root, path.join(entry.parentPath, entry.name))
				.split(path.sep)
				.join("/")
		);
};
