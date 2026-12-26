import { INSTITUTE } from "@/config/institute";

import { InstituteLogo } from "./institute-logo";

export const InstituteBlock = () => (
	<div className="flex flex-col items-center gap-2 text-sm">
		<InstituteLogo className="h-20 w-auto" />
		<a
			className="hover:text-brand font-serif text-base font-semibold"
			href={INSTITUTE.url}
			rel="noreferrer"
			target="_blank"
		>
			{INSTITUTE.name}
		</a>
		<p className="text-muted-foreground">
			{`${INSTITUTE.street}, ${INSTITUTE.postalCode} ${INSTITUTE.city} (${INSTITUTE.province})`}
		</p>
	</div>
);
