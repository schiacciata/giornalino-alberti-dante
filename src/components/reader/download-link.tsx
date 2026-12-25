import { DownloadIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { buttonVariants } from "@/components/ui/button";

export const DownloadLink = ({ url }: { url: string }) => {
	const { t } = useTranslation("reader");

	return (
		<a
			className={buttonVariants({ variant: "outline" })}
			href={url}
			rel="noopener noreferrer"
			target="_blank"
		>
			<DownloadIcon />
			{t("download")}
		</a>
	);
};
