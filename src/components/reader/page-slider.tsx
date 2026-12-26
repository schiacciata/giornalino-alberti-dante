import { useTranslation } from "react-i18next";

export const PageSlider = ({
	page,
	pageCount,
	onChange,
}: {
	page: number;
	pageCount: number;
	onChange: (page: number) => void;
}) => {
	const { t } = useTranslation("reader");

	return (
		<input
			aria-label={t("goToPage")}
			className="accent-brand w-full min-w-0 cursor-pointer"
			max={pageCount}
			min={1}
			onChange={(event) => {
				onChange(Number(event.target.value));
			}}
			type="range"
			value={page}
		/>
	);
};
