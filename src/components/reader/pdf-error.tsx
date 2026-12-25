import { RotateCwIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";

export const PdfError = ({ onRetry }: { onRetry: () => void }) => {
	const { t } = useTranslation("reader");

	return (
		<div
			className="flex flex-col items-center gap-4 py-12 text-center"
			role="alert"
		>
			<p className="text-destructive">{t("error")}</p>
			<Button onClick={onRetry} variant="outline">
				<RotateCwIcon />
				{t("retry")}
			</Button>
		</div>
	);
};
