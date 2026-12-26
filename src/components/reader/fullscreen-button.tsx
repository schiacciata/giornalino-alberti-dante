import { MaximizeIcon, MinimizeIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";

export const FullscreenButton = ({
	isFullscreen,
	onToggle,
}: {
	isFullscreen: boolean;
	onToggle: () => void;
}) => {
	const { t } = useTranslation("reader");

	return (
		<Button
			aria-label={t(isFullscreen ? "exitFullscreen" : "fullscreen")}
			onClick={onToggle}
			size="icon"
			variant="ghost"
		>
			{isFullscreen ? <MinimizeIcon /> : <MaximizeIcon />}
		</Button>
	);
};
