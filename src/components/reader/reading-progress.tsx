export const ReadingProgress = ({
	page,
	pageCount,
}: {
	page: number;
	pageCount: number;
}) => (
	// The page number is already announced by the page switcher.
	<svg aria-hidden="true" className="bg-muted h-1 w-full rounded-full">
		<rect
			className="fill-brand transition-all duration-300"
			height="100%"
			width={`${(page / pageCount) * 100}%`}
		/>
	</svg>
);
