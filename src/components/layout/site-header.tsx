import { Link } from "@tanstack/react-router";

import { LocaleSwitcher } from "@/components/i18n/locale-switcher";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { SITE } from "@/config/site";

import { GithubLink } from "./github-link";
import { HeaderNav } from "./header-nav";

export const SiteHeader = () => (
	<header className="border-b">
		<div className="mx-auto w-full max-w-5xl px-4">
			<div className="flex items-center justify-between gap-4 pt-3">
				<Link
					className="text-lg font-semibold tracking-tight text-balance sm:text-xl"
					to="/"
				>
					{SITE.title}
				</Link>
				<div className="flex shrink-0 items-center gap-1">
					<LocaleSwitcher />
					<ThemeToggle />
					<GithubLink />
				</div>
			</div>
			<HeaderNav />
		</div>
	</header>
);
