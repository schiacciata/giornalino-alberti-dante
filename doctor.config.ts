import { defineConfig } from "react-doctor/api";

import { IGNORED_PATHS } from "./scripts/ignored-paths.ts";

export default defineConfig({
	ignore: { files: IGNORED_PATHS },
});
