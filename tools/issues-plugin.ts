import type { Plugin } from "vite";

// STUB: owned by the issues agent.
export const issuesPlugin = (): Plugin => ({
	name: "issues",
	resolveId: (id) => (id === "virtual:issues" ? "\0virtual:issues" : null),
	load: (id) => (id === "\0virtual:issues" ? "export const issues = [];" : null),
});
