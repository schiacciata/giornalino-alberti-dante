import type { LeafPages } from "@/lib/book/leaf-pages";

import { PdfPage } from "./pdf-page";

interface BookLeafProps {
	leaf: number;
	pages: LeafPages;
	turned: number;
	shown: number[];
	width: number;
	slug: string;
	onRetry: () => void;
}

export const BookLeaf = ({
	leaf,
	pages,
	turned,
	shown,
	width,
	slug,
	onRetry,
}: BookLeafProps) => {
	const isTurned = leaf < turned;
	// 0 lies on top of its side of the book, 1 just below.
	const depth = isTurned ? turned - 1 - leaf : leaf - turned;

	const render = (page: number | undefined) =>
		page !== undefined && (
			<PdfPage
				current={shown.includes(page)}
				onRetry={onRetry}
				page={page}
				slug={slug}
				width={width}
			/>
		);

	return (
		<div
			data-depth={depth}
			data-leaf={leaf}
			data-turned={isTurned}
			inert={depth > 0}
		>
			<div data-face="front">{render(pages.front)}</div>
			<div data-face="back">{render(pages.back)}</div>
		</div>
	);
};
