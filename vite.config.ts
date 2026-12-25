import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

import { issuesPlugin } from "./tools/issues-plugin.ts";

export default defineConfig({
	resolve: { alias: { "@": fileURLToPath(new URL("src", import.meta.url)) } },
	plugins: [
		issuesPlugin(),
		tailwindcss(),
		tanstackStart({ prerender: { enabled: true, crawlLinks: true } }),
		react(),
	],
});
