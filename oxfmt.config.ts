import { defineConfig } from "oxfmt";
import ultracite from "ultracite/oxfmt";

import { IGNORED_PATHS } from "./scripts/ignored-paths.ts";

export default defineConfig({
	...ultracite,
	ignorePatterns: [
		...(ultracite.ignorePatterns ?? []),
		...IGNORED_PATHS,
		"**/*.md",
		"**/*.mdx",
	],
	useTabs: true,
});
