import { HomeLink } from "./home-link";
import { StatusMessage } from "./status-message";
import { useNotFoundTexts } from "./use-not-found-texts";

export const NotFound = () => {
	const texts = useNotFoundTexts();

	return (
		<StatusMessage
			title={texts.notFoundTitle}
			description={texts.notFoundDescription}
		>
			<HomeLink />
		</StatusMessage>
	);
};
