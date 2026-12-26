import type { ReactNode } from "react";

export const PageHeader = ({
	title,
	subtitle,
	children,
}: {
	title: string;
	subtitle: string;
	children?: ReactNode;
}) => (
	<header className="border-foreground flex flex-col items-center gap-4 border-b-4 border-double pt-4 pb-8 text-center">
		<h1 className="font-serif text-5xl font-bold tracking-tight text-balance sm:text-7xl">
			{title}
		</h1>
		<p className="text-muted-foreground font-serif text-lg italic">
			{subtitle}
		</p>
		{children}
	</header>
);
