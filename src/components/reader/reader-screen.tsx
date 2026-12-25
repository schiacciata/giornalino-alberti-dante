import { useParams } from "@tanstack/react-router";

import { Reader } from "./reader";

export const ReaderScreen = () => {
	const { year, slug } = useParams({ from: "/issues/$year/$slug" });

	return <Reader year={Number(year)} slug={slug} />;
};
