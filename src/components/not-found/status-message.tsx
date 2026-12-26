import { NewspaperIcon } from "lucide-react";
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
	<section className="flex min-h-[60vh] items-center justify-center">
		{/* A loose sheet, slipped out of the paper. */}
		<div className="bg-card flex w-full max-w-md flex-col items-center gap-5 rounded-lg border px-6 py-12 text-center shadow-xl motion-safe:-rotate-1">
			<NewspaperIcon aria-hidden="true" className="text-brand size-10" />
			<h1 className="border-foreground border-b-4 border-double pb-4 font-serif text-4xl font-bold tracking-tight text-balance">
				{title}
			</h1>
			<p className="text-muted-foreground font-serif text-lg italic">
				{description}
			</p>
			<div className="flex flex-wrap justify-center gap-2">{children}</div>
		</div>
	</section>
);
