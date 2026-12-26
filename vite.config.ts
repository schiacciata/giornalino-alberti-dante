import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { SITE } from "./src/config/site.ts";
import { issuesPlugin } from "./tools/issues-plugin.ts";

export default defineConfig({
	resolve: { alias: { "@": fileURLToPath(new URL("src", import.meta.url)) } },
	plugins: [
		issuesPlugin(),
		tailwindcss(),
		tanstackStart({
			sitemap: { host: SITE.url },
			// An empty shell, emitted as dist/client/404.html for Workers'
			// `not_found_handling: "404-page"`. It has no route content, so any
			// unknown URL hydrates it without a mismatch.
			spa: {
				enabled: true,
				// Its own path (caught by src/routes/$.tsx), so no page is replaced.
				maskPath: "/404",
				prerender: { outputPath: "/404", crawlLinks: false },
			},
			prerender: {
				enabled: true,
				crawlLinks: true,
			},
			// The archive index is also found with a slash: list it once.
			pages: [{ path: "/archive/", sitemap: { exclude: true } }],
		}),
		react(),
	],
});
