import { INSTITUTE } from "@/config/institute";

/** Decorative: the institute's name is always written next to it. */
export const InstituteLogo = ({ className }: { className: string }) => (
	<img
		alt=""
		className={className}
		height={286}
		src={INSTITUTE.logo}
		width={250}
	/>
);
