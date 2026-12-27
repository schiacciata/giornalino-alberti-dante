export interface HeadImage {
	/** Public path on this site. */
	path: string;
	/** In pixels, when known. Only a landscape image gets a large social card. */
	size?: { width: number; height: number };
}
