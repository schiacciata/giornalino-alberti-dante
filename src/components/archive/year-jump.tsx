import { useTranslation } from "react-i18next";

import { buttonVariants } from "@/components/ui/button";

export const YearJump = ({ years }: { years: number[] }) => {
	const { t } = useTranslation("archive");

	return (
		<nav aria-label={t("jump")}>
			<ul className="flex flex-wrap gap-2">
				{years.map((year) => (
					<li key={year}>
						<a
							className={buttonVariants({ size: "sm", variant: "outline" })}
							href={`#year-${year}`}
						>
							{year}
						</a>
					</li>
				))}
			</ul>
		</nav>
	);
};
