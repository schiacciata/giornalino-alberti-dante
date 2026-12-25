import type { ReactNode } from "react";

import { MAIN_CONTENT_ID } from "./main-content-id";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { SkipLink } from "./skip-link";

export const SiteShell = ({ children }: { children: ReactNode }) => (
	<div className="flex min-h-dvh flex-col">
		<SkipLink />
		<SiteHeader />
		<main
			className="mx-auto w-full max-w-5xl flex-1 px-4 py-8"
			id={MAIN_CONTENT_ID}
			tabIndex={-1}
		>
			{children}
		</main>
		<SiteFooter />
	</div>
);
