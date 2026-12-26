import { Link } from "@tanstack/react-router";
import { ChevronRightIcon } from "lucide-react";
import { useId } from "react";
import { useTranslation } from "react-i18next";

import { IssueGrid } from "@/components/issue/issue-grid";
import { SectionHeading } from "@/components/layout/section-heading";
import { buttonVariants } from "@/components/ui/button";
import type { Issue } from "@/types/issue";

export const RecentIssues = ({ issues }: { issues: Issue[] }) => {
	const { t } = useTranslation("home");
	const headingId = useId();

	return (
		<section aria-labelledby={headingId} className="flex flex-col gap-8">
			<SectionHeading id={headingId} title={t("recent")}>
				<Link className={buttonVariants({ variant: "link" })} to="/archive">
					{t("browseArchive")}
					<ChevronRightIcon aria-hidden="true" />
				</Link>
			</SectionHeading>
			<IssueGrid issues={issues} />
		</section>
	);
};
