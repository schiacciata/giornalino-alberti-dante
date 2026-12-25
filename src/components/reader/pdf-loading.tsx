import { useTranslation } from "react-i18next";

import { Skeleton } from "@/components/ui/skeleton";

export const PdfLoading = ({ percent }: { percent?: number | undefined }) => {
	const { t } = useTranslation("reader");

	return (
		<output className="mx-auto flex w-full max-w-[800px] flex-col items-center gap-3">
			<p className="text-muted-foreground text-sm">
				{percent === undefined
					? t("loading")
					: t("loadingProgress", { percent })}
			</p>
			<Skeleton className="aspect-[210/297] w-full" />
		</output>
	);
};
