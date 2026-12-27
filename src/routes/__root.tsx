import { createRootRoute } from "@tanstack/react-router";

import { RootDocument } from "@/components/layout/root-document";
import { buildHead } from "@/lib/seo/build-head";

import globalsCss from "@/styles/globals.css?url";

export const Route = createRootRoute({
	head: () => {
		const head = buildHead({});

		return {
			meta: [
				{ charSet: "utf-8" },
				{ name: "viewport", content: "width=device-width, initial-scale=1" },
				...head.meta,
			],
			links: [
				{ rel: "stylesheet", href: globalsCss },
				{ rel: "icon", href: "/favicon.ico" },
				{ rel: "apple-touch-icon", href: "/images/icon-192x192.png" },
				{ rel: "manifest", href: "/manifest.webmanifest" },
			],
		};
	},
	shellComponent: RootDocument,
});
