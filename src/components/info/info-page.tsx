import { PageHeader } from "@/components/layout/page-header";

import { InfoSection } from "./info-section";

export const InfoPage = ({
	title,
	subtitle,
	sections,
	links,
}: {
	title: string;
	subtitle: string;
	sections: readonly { title: string; body: string }[];
	links: readonly { label: string; href: string }[];
}) => (
	<div className="flex flex-col gap-8">
		<PageHeader subtitle={subtitle} title={title} />
		<div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
			{sections.map((section) => (
				<InfoSection
					body={section.body}
					key={section.title}
					title={section.title}
				/>
			))}
			<ul className="flex flex-col gap-2 text-sm break-all">
				{links.map(({ label, href }) => (
					<li key={href}>
						<a className="text-brand underline" href={href}>
							{label}
						</a>
					</li>
				))}
			</ul>
		</div>
	</div>
);
