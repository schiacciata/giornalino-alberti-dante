import { useTranslation } from "react-i18next";

import { IssueCover } from "@/components/issue/issue-cover";

export const PdfLoading = ({
	slug,
	percent,
}: {
	slug: string;
	percent?: number | undefined;
}) => {
	const { t } = useTranslation("reader");

	return (
		<output className="mx-auto flex w-full max-w-[800px] flex-col items-center gap-3">
			<p className="text-muted-foreground text-sm">
				{percent === undefined
					? t("loading")
					: t("loadingProgress", { percent })}
			</p>
			{/* The front page is there at once, while the whole PDF downloads. */}
			<IssueCover priority slug={slug} />
		</output>
	);
};
