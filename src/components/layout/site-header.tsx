import { Link } from "@tanstack/react-router";
import { cn } from "cn";

import { LocaleSwitcher } from "@/components/i18n/locale-switcher";
import { InstituteLogo } from "@/components/institute/institute-logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { SITE } from "@/config/site";

import { GithubLink } from "./github-link";
import { HeaderNav } from "./header-nav";
import { useIsScrolled } from "./use-is-scrolled";

export const SiteHeader = () => {
	const scrolled = useIsScrolled();

	return (
		<header
			className={cn(
				"motion-safe:animate-in motion-safe:slide-in-from-top border-t-brand sticky top-0 z-40 border-t-4 border-b transition-colors motion-safe:duration-500",
				scrolled ? "bg-background/80 backdrop-blur-xl" : "border-transparent"
			)}
		>
			<div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-3 px-4 pt-2 sm:flex-nowrap sm:gap-x-6 sm:pt-0">
				<Link className="flex items-center gap-2" to="/">
					<InstituteLogo className="h-8 w-auto" />
					<span className="font-serif text-base font-bold whitespace-nowrap italic sm:text-xl">
						{SITE.title}
					</span>
				</Link>
				<div className="order-last w-full sm:order-none sm:mr-auto sm:w-auto">
					<HeaderNav />
				</div>
				<div className="flex shrink-0 items-center gap-1">
					<LocaleSwitcher />
					<ThemeToggle />
					<GithubLink />
				</div>
			</div>
		</header>
	);
};
