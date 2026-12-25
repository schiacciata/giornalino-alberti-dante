export interface Issue {
	year: number;
	/** 1-12 */
	month: number;
	/** File name without extension, e.g. `gennaio_2026`. */
	slug: string;
	/** Repository path, e.g. `pdfs/2026/gennaio_2026.pdf`. */
	path: string;
	/** Raw GitHub URL of the PDF. */
	url: string;
}
