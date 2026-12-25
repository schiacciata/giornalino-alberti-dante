import { useCallback, useEffect, useState } from "react";

import { clampPage } from "@/lib/reader/clamp-page";
import { getPageStep } from "@/lib/reader/get-page-step";

const IGNORED_TARGETS =
	"input, textarea, select, [contenteditable], [role='menu']";

export const usePageNavigation = (pageCount: number) => {
	const [page, setPage] = useState(1);

	const goBy = useCallback(
		(step: number) => {
			setPage((current) => clampPage(current + step, pageCount));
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

			goBy(step);
		};

		window.addEventListener("keydown", onKeyDown);

		return () => {
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [goBy]);

	return { page, goBy };
};
