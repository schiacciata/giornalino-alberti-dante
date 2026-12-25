import { afterEach, beforeEach, expect, test } from "bun:test";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { scanIssues } from "./scan-issues.ts";

let root = "";

beforeEach(async () => {
	root = await mkdtemp(join(tmpdir(), "issues-"));
	await mkdir(join(root, "pdfs", "2025"), { recursive: true });
	await writeFile(join(root, "pdfs", "2025", "maggio_2025.pdf"), "");
	await writeFile(join(root, "pdfs", ".DS_Store"), "");
});

afterEach(async () => {
	await rm(root, { recursive: true, force: true });
});

test("lists the PDFs and ignores hidden files", async () => {
	const issues = await scanIssues(root);

	expect(issues.map((issue) => issue.path)).toEqual(["pdfs/2025/maggio_2025.pdf"]);
});

test("fails on a file that does not match the naming", async () => {
	await writeFile(join(root, "pdfs", "2025", "notes.txt"), "");

	expect(scanIssues(root)).rejects.toThrow("pdfs/2025/notes.txt");
});
