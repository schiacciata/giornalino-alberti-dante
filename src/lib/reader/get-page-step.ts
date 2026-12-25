export const getPageStep = (key: string): -1 | 0 | 1 => {
	if (key === "ArrowLeft") {
		return -1;
	}

	return key === "ArrowRight" ? 1 : 0;
};
