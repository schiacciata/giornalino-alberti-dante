import { useParams } from "@tanstack/react-router";

import { ArchiveYear } from "./archive-year";

export const ArchiveYearScreen = () => {
	const { year } = useParams({ from: "/archive/$year" });
	return <ArchiveYear year={Number(year)} />;
};
