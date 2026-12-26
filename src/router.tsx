import { createRouter } from "@tanstack/react-router";

import { ErrorScreen } from "@/components/not-found/error-screen";
import { NotFound } from "@/components/not-found/not-found";

import { routeTree } from "./routeTree.gen";

export const getRouter = () =>
	createRouter({
		routeTree,
		defaultPreload: "intent",
		defaultNotFoundComponent: NotFound,
		defaultErrorComponent: ErrorScreen,
		scrollRestoration: true,
		defaultViewTransition: true,
	});

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
