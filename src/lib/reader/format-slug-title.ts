/** `gennaio_2026` becomes `Gennaio 2026`. */
export const formatSlugTitle = (slug: string): string => {
	const words = slug.replaceAll("_", " ");

	return words.charAt(0).toUpperCase() + words.slice(1);
};
