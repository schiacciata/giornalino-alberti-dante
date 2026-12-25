import type { ErrorComponentProps } from "@tanstack/react-router";
import { RotateCcwIcon } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { logger } from "@/lib/logger";

import { HomeLink } from "./home-link";
import { StatusMessage } from "./status-message";
import { useNotFoundTexts } from "./use-not-found-texts";

export const ErrorScreen = ({ error, reset }: ErrorComponentProps) => {
	const texts = useNotFoundTexts();

	useEffect(() => {
		logger.error("Route rendering failed", error);
	}, [error]);

	return (
		<StatusMessage
			title={texts.errorTitle}
			description={texts.errorDescription}
		>
			<Button onClick={reset}>
				<RotateCcwIcon />
				{texts.retry}
			</Button>
			<HomeLink />
		</StatusMessage>
	);
};
