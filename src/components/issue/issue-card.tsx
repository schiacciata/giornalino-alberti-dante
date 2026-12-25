import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import type { Issue } from "@/types/issue";

import { useIssueTitle } from "./use-issue-title";

export const IssueCard = ({ issue }: { issue: Issue }) => {
	const { t } = useTranslation("home");
	const title = useIssueTitle(issue);

	return (
		<Link
			className="group focus-visible:ring-ring/50 block h-full rounded-xl outline-none focus-visible:ring-3"
			params={{ slug: issue.slug, year: String(issue.year) }}
			to="/issues/$year/$slug"
		>
			<Card className="h-full">
				<CardHeader>
					<CardTitle>{title}</CardTitle>
					<CardDescription className="flex items-center">
						{t("readIssue")}
						<ArrowRightIcon
							aria-hidden="true"
							className="ml-1 size-4 transition-transform group-hover:translate-x-0.5"
						/>
					</CardDescription>
				</CardHeader>
			</Card>
		</Link>
	);
};
