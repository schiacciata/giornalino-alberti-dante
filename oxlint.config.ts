import { defineConfig } from "oxlint";
import antiSlop from "ultracite/oxlint/anti-slop";
import core from "ultracite/oxlint/core";
import react from "ultracite/oxlint/react";
import shadcn from "ultracite/oxlint/shadcn";
import tanstack from "ultracite/oxlint/tanstack";

import { IGNORED_PATHS } from "./scripts/ignored-paths.ts";

export default defineConfig({
	env: core.env,
	extends: [core, react, antiSlop, tanstack, shadcn],
	ignorePatterns: [...(core.ignorePatterns ?? []), ...IGNORED_PATHS],
	options: { typeAware: true },
	rules: {
		"import/no-namespace": "error",
		"max-lines": ["error", { max: 300 }],
	},
});
