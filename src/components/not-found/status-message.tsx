import type { ReactNode } from "react";

interface StatusMessageProps {
	title: string;
	description: string;
	children: ReactNode;
}

export const StatusMessage = ({
	title,
	description,
	children,
}: StatusMessageProps) => (
	<section className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
		<h1 className="font-serif text-4xl font-bold tracking-tight">{title}</h1>
		<p className="text-muted-foreground">{description}</p>
		<div className="flex flex-wrap justify-center gap-2">{children}</div>
	</section>
);
