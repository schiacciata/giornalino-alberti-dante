import type { ReactNode } from "react";

/** A newspaper section label: small capitals between rules. */
export const SectionHeading = ({
	id,
	title,
	children,
}: {
	id: string;
	title: string;
	children?: ReactNode;
}) => (
	<div className="border-foreground flex items-end justify-between gap-4 border-t-2 pt-3">
		<h2 className="font-serif text-2xl font-semibold italic" id={id}>
			{title}
		</h2>
		{children}
	</div>
);
