import { coverPath } from "../../../tools/covers/cover-path";

/** Front page image rendered at build time by `tools/covers`. */
export const getCoverUrl = (slug: string): string =>
	`${import.meta.env.BASE_URL}${coverPath(slug)}`;
