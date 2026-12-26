import { useCallback, useEffect, useState } from "react";

import { getMaxTurned } from "@/lib/book/get-max-turned";
import { getPageOfTurned } from "@/lib/book/get-page-of-turned";
import { getTurned } from "@/lib/book/get-turned";
import { clampPage } from "@/lib/reader/clamp-page";
import { getPageStep } from "@/lib/reader/get-page-step";

const IGNORED_TARGETS =
	"input, textarea, select, [contenteditable], [role='menu']";

export const usePageNavigation = (pageCount: number, spread: boolean) => {
	const [page, setPage] = useState(1);
	const maxTurned = getMaxTurned(pageCount, spread);
	const turned = Math.min(getTurned(page, spread), maxTurned);

	const turnBy = useCallback(
		(step: number) => {
			setPage((current) => {
				const next = getTurned(current, spread) + step;

				return getPageOfTurned(
					Math.max(0, Math.min(next, getMaxTurned(pageCount, spread))),
					spread
				);
			});
		},
		[pageCount, spread]
	);

	const goTo = useCallback(
		(target: number) => {
			setPage(clampPage(target, pageCount));
		},
		[pageCount]
	);

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			const step = getPageStep(event.key);

			const modified =
				event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;

			const typing =
				event.target instanceof Element &&
				event.target.closest(IGNORED_TARGETS) !== null;

			if (step === 0 || modified || typing || event.defaultPrevented) {
				return;
			}

			turnBy(step);
		};

		window.addEventListener("keydown", onKeyDown);

		return () => {
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [turnBy]);

	return { page, turned, maxTurned, turnBy, goTo };
};
