import { useCallback, useState } from "react";

export const useElementWidth = () => {
	const [width, setWidth] = useState<number>();

	const ref = useCallback((node: HTMLElement | null) => {
		const observer = new ResizeObserver(([entry]) => {
			if (entry) {
				setWidth(entry.contentRect.width);
			}
		});

		if (node) {
			observer.observe(node);
		}

		return () => {
			observer.disconnect();
		};
	}, []);

	return { ref, width };
};
