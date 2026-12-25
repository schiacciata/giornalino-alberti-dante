import { Link } from "@tanstack/react-router";
import { ChevronRightIcon } from "lucide-react";
import { useId } from "react";
import { useTranslation } from "react-i18next";

import { IssueGrid } from "@/components/issue/issue-grid";
import { buttonVariants } from "@/components/ui/button";
import type { Issue } from "@/types/issue";

export const RecentIssues = ({ issues }: { issues: Issue[] }) => {
	const { t } = useTranslation("home");
	const headingId = useId();

	return (
		<section aria-labelledby={headingId} className="flex flex-col gap-6">
			<div className="flex items-end justify-between gap-4 border-b pb-2">
				<h2 className="font-serif text-2xl font-semibold" id={headingId}>
					{t("recent")}
				</h2>
				<Link className={buttonVariants({ variant: "link" })} to="/archive">
					{t("browseArchive")}
					<ChevronRightIcon aria-hidden="true" />
				</Link>
			</div>
			<IssueGrid issues={issues} />
		</section>
	);
};
