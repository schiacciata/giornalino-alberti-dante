import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";

interface PageSwitcherProps {
	page: number;
	pageCount: number;
	onStep: (step: number) => void;
}

export const PageSwitcher = ({
	page,
	pageCount,
	onStep,
}: PageSwitcherProps) => {
	const { t } = useTranslation("reader");

	return (
		<nav
			aria-label={t("pagination")}
			className="flex items-center justify-center gap-4"
		>
			<Button
				aria-label={t("previousPage")}
				disabled={page <= 1}
				onClick={() => {
					onStep(-1);
				}}
				size="icon"
				variant="outline"
			>
				<ChevronLeftIcon />
			</Button>
			<p
				aria-live="polite"
				className="min-w-32 text-center text-sm tabular-nums"
			>
				{t("pageOf", { page, total: pageCount })}
			</p>
			<Button
				aria-label={t("nextPage")}
				disabled={page >= pageCount}
				onClick={() => {
					onStep(1);
				}}
				size="icon"
				variant="outline"
			>
				<ChevronRightIcon />
			</Button>
		</nav>
	);
};
