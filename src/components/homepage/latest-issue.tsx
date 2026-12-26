import { Link } from "@tanstack/react-router";
import { BookOpenIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { IssueBooklet } from "@/components/issue/issue-booklet";
import { useIssueTitle } from "@/components/issue/use-issue-title";
import { DownloadLink } from "@/components/reader/download-link";
import { buttonVariants } from "@/components/ui/button";
import type { Issue } from "@/types/issue";

export const LatestIssue = ({ issue }: { issue: Issue }) => {
	const { t } = useTranslation("home");
	const title = useIssueTitle(issue);
	const params = { slug: issue.slug, year: String(issue.year) };

	return (
		<section className="bg-card grid items-center gap-8 rounded-lg border p-6 shadow-sm sm:grid-cols-2 sm:gap-12 sm:p-12">
			<Link
				aria-hidden="true"
				className="mx-auto block w-full max-w-72"
				params={params}
				tabIndex={-1}
				to="/issues/$year/$slug"
			>
				<IssueBooklet priority slug={issue.slug} />
			</Link>
			<div className="flex flex-col items-center gap-5 text-center sm:items-start sm:text-left">
				<p className="bg-brand text-background rounded-sm px-2 py-1 text-xs font-semibold tracking-widest uppercase">
					{t("latest")}
				</p>
				<h2 className="font-serif text-5xl leading-none font-bold text-balance lg:text-6xl">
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
