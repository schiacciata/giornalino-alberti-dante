/** Public path of an issue's cover image. Slugs carry the year, so they are unique. */
export const coverPath = (slug: string): string => `covers/${slug}.webp`;
