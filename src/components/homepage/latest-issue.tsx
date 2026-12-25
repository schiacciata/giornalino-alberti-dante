import { Link } from "@tanstack/react-router";
import { BookOpenIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { IssueCover } from "@/components/issue/issue-cover";
import { useIssueTitle } from "@/components/issue/use-issue-title";
import { DownloadLink } from "@/components/reader/download-link";
import { buttonVariants } from "@/components/ui/button";
import type { Issue } from "@/types/issue";

export const LatestIssue = ({ issue }: { issue: Issue }) => {
	const { t } = useTranslation("home");
	const title = useIssueTitle(issue);
	const params = { slug: issue.slug, year: String(issue.year) };

	return (
		<section className="grid items-center gap-8 sm:grid-cols-[minmax(0,18rem)_1fr] sm:gap-12">
			<Link
				aria-hidden="true"
				className="mx-auto block w-full max-w-72 transition-transform duration-500 motion-safe:-rotate-2 motion-safe:hover:rotate-0"
				params={params}
				tabIndex={-1}
				to="/issues/$year/$slug"
			>
				<IssueCover className="shadow-2xl" priority slug={issue.slug} />
			</Link>
			<div className="flex flex-col items-center gap-4 text-center sm:items-start sm:text-left">
				<p className="text-brand text-xs font-semibold tracking-widest uppercase">
					{t("latest")}
				</p>
				<h2 className="font-serif text-4xl font-semibold sm:text-5xl">
					{title}
				</h2>
				<div className="flex flex-wrap justify-center gap-3">
					<Link
						className={buttonVariants({ size: "lg" })}
						params={params}
						to="/issues/$year/$slug"
					>
						<BookOpenIcon aria-hidden="true" />
						{t("readIssue")}
					</Link>
					<DownloadLink url={issue.url} />
				</div>
			</div>
		</section>
	);
};
