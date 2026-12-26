import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";

import { PageSlider } from "./page-slider";

interface PageSwitcherProps {
	page: number;
	pageCount: number;
	shown: number[];
	canGoBack: boolean;
	canGoForward: boolean;
	onTurn: (step: number) => void;
	onGoTo: (page: number) => void;
}

export const PageSwitcher = ({
	page,
	pageCount,
	shown,
	canGoBack,
	canGoForward,
	onTurn,
	onGoTo,
}: PageSwitcherProps) => {
	const { t } = useTranslation("reader");
	const [first = page, last] = shown;

	return (
		<nav
			aria-label={t("pagination")}
			className="flex flex-1 items-center gap-2"
		>
			<Button
				aria-label={t("previousPage")}
				disabled={!canGoBack}
				onClick={() => {
					onTurn(-1);
				}}
				size="icon"
				variant="outline"
			>
				<ChevronLeftIcon />
			</Button>
			<div className="flex flex-1 flex-col items-center">
				<PageSlider onChange={onGoTo} page={page} pageCount={pageCount} />
				<p aria-live="polite" className="text-xs tabular-nums">
					{last === undefined
						? t("pageOf", { page: first, total: pageCount })
						: t("pagesOf", { first, last, total: pageCount })}
				</p>
			</div>
			<Button
				aria-label={t("nextPage")}
				disabled={!canGoForward}
				onClick={() => {
					onTurn(1);
				}}
				size="icon"
				variant="outline"
			>
				<ChevronRightIcon />
			</Button>
		</nav>
	);
};
