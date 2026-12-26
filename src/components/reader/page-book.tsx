import { useCallback } from "react";

import { getLeafPages } from "@/lib/book/get-leaf-pages";
import { getLeafWindow } from "@/lib/book/get-leaf-window";

import { BookLeaf } from "./book-leaf";
import { useBookDrag } from "./use-book-drag";
import { useIsZoomed } from "./use-is-zoomed";

import "@/styles/book.css";

interface PageBookProps {
	pageCount: number;
	turned: number;
	maxTurned: number;
	shown: number[];
	spread: boolean;
	width: number;
	ratio: number;
	slug: string;
	onTurn: (step: number) => void;
	onRetry: () => void;
}

/**
 * The pages as leaves bound down the middle. Turning changes a leaf's state, so
 * CSS animates it, and the pages on either side are already rendered.
 */
export const PageBook = ({
	pageCount,
	turned,
	maxTurned,
	shown,
	spread,
	width,
	ratio,
	slug,
	onTurn,
	onRetry,
}: PageBookProps) => {
	const isZoomed = useIsZoomed();

	const drag = useBookDrag({
		turned,
		maxTurned,
		pageWidth: width,
		spread,
		onTurn,
	});

	const size = useCallback(
		(node: HTMLDivElement | null) => {
			node?.style.setProperty("--page-width", `${width}px`);
			node?.style.setProperty("--ratio", String(ratio));
		},
		[width, ratio]
	);

	return (
		<div
			{...drag}
			data-book
			data-end={spread && shown.length === 1 && turned > 0}
			data-spread={spread}
			data-start={spread && turned === 0}
			data-zoomed={isZoomed}
			ref={size}
		>
			{getLeafWindow(turned, pageCount, spread).map((leaf) => (
				<BookLeaf
					key={leaf}
					leaf={leaf}
					onRetry={onRetry}
					pages={getLeafPages(leaf, pageCount, spread)}
					shown={shown}
					slug={slug}
					turned={turned}
					width={width}
				/>
			))}
		</div>
	);
};
