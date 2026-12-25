import { HeadContent, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { I18nProvider } from "@/components/i18n/i18n-provider";
import { THEME_SCRIPT } from "@/components/theme/theme-script";

import { SiteShell } from "./site-shell";

export const RootDocument = ({ children }: { children: ReactNode }) => (
	<html lang="it" suppressHydrationWarning>
		<head>
			<HeadContent />
			{/* Runs before paint, so the page never flashes the wrong theme. */}
			{/* oxlint-disable-next-line react/no-danger -- a constant of our own, never user input */}
			<script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
		</head>
		<body>
			<I18nProvider>
				<SiteShell>{children}</SiteShell>
			</I18nProvider>
			<Scripts />
		</body>
	</html>
);
