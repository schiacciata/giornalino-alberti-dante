import { cn } from "cn";

import { getCoverUrl } from "./get-cover-url";

interface IssueCoverProps {
	slug: string;
	className?: string;
	/** Load right away: for the cover at the top of the page. */
	priority?: boolean;
}

/** Decorative: the issue title is always written next to it. */
export const IssueCover = ({
	slug,
	className,
	priority = false,
}: IssueCoverProps) => (
	<img
		alt=""
		className={cn(
			"bg-muted aspect-[210/297] w-full rounded-md object-cover shadow-md ring-1 ring-black/10",
			className
		)}
		fetchPriority={priority ? "high" : "auto"}
		height={849}
		loading={priority ? "eager" : "lazy"}
		src={getCoverUrl(slug)}
		width={600}
	/>
);
