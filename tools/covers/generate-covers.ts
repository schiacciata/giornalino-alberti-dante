import { mkdir } from "node:fs/promises";
import path from "node:path";

import { scanIssues } from "../issues/scan-issues.ts";
import { coverPath } from "./cover-path.ts";
import { isUpToDate } from "./is-up-to-date.ts";
import { renderCover } from "./render-cover.ts";

const root = path.resolve(import.meta.dirname, "../..");

await mkdir(path.join(root, "public", "covers"), { recursive: true });

// One at a time: each PDF is several megabytes once decoded.
for (const issue of await scanIssues(root)) {
	const source = path.join(root, issue.path);
	const target = path.join(root, "public", coverPath(issue.slug));

	// oxlint-disable-next-line no-await-in-loop
	if (!(await isUpToDate(target, source))) {
		// oxlint-disable-next-line no-await-in-loop
		await renderCover(root, source, target);
	}
}
