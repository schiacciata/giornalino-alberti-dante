import path from "node:path";

import { scanIssues } from "../issues/scan-issues.ts";
import { buildLlmsTxt } from "./build-llms-txt.ts";

const root = path.resolve(import.meta.dirname, "../..");

await Bun.write(
	path.join(root, "public", "llms.txt"),
	buildLlmsTxt(await scanIssues(root))
);
