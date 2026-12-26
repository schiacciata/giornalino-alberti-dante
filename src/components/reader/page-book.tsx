import { getPageWindow } from "@/lib/reader/get-page-window";

import { PdfPage } from "./pdf-page";
import { useSwipe } from "./use-swipe";

import "@/styles/book.css";

interface PageBookProps {
	page: number;
	pageCount: number;
	width: number;
	slug: string;
	onStep: (step: number) => void;
	onRetry: () => void;
}

/**
 * The pages as leaves bound on the left. Turning only changes a leaf's state, so
 * CSS animates it, and the neighbouring pages are already rendered.
 */
export const PageBook = ({
	page,
	pageCount,
	width,
	slug,
	onStep,
	onRetry,
}: PageBookProps) => {
	const swipe = useSwipe(onStep);

	return (
		<div data-book {...swipe}>
			{getPageWindow(page, pageCount).map((number) => (
				<div
					data-leaf
					data-turned={number < page}
					inert={number !== page}
					key={number}
				>
					<PdfPage
						current={number === page}
						onRetry={onRetry}
						page={number}
						slug={slug}
						width={width}
					/>
				</div>
			))}
		</div>
	);
};
