import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { issuesPlugin } from "./tools/issues-plugin.ts";

export default defineConfig({
	resolve: { alias: { "@": fileURLToPath(new URL("src", import.meta.url)) } },
	plugins: [
		issuesPlugin(),
		tailwindcss(),
		tanstackStart({
			pages: [
				{ path: "/" },
				// Emitted as dist/client/404.html for Workers' `not_found_handling: "404-page"`.
				{
					path: "/404",
					prerender: { autoSubfolderIndex: false, crawlLinks: false },
				},
			],
			prerender: { enabled: true, crawlLinks: true },
		}),
		react(),
	],
});
