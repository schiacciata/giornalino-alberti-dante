import path from "node:path";

import type { Plugin } from "vite";

import { scanIssues } from "./issues/scan-issues.ts";

const MODULE_ID = "virtual:issues";
const RESOLVED_ID = `\0${MODULE_ID}`;

/** Lists `pdfs/` at build time as `virtual:issues`. The PDFs themselves are never bundled. */
export const issuesPlugin = (): Plugin => {
	let root = process.cwd();

	return {
		name: "issues",
		configResolved: (config) => {
			({ root } = config);
		},
		resolveId: (id) => (id === MODULE_ID ? RESOLVED_ID : null),
		async load(id) {
			if (id !== RESOLVED_ID) {
				return null;
			}

			const issues = await scanIssues(root);

			return `export const issues = ${JSON.stringify(issues)};`;
		},
		// In dev, rebuild the list when a PDF is added, removed or renamed.
		hotUpdate({ file, type }) {
			if (
				type === "update" ||
				!path.resolve(file).startsWith(path.join(root, "pdfs") + path.sep)
			) {
				return;
			}

			const module = this.environment.moduleGraph.getModuleById(RESOLVED_ID);

			if (module) {
				this.environment.moduleGraph.invalidateModule(module);
				this.environment.hot.send({ type: "full-reload" });
			}
		},
	};
};
