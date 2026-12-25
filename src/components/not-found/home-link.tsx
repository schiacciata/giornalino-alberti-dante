import { Link } from "@tanstack/react-router";
import { HouseIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useNotFoundTexts } from "./use-not-found-texts";

export const HomeLink = () => {
	const texts = useNotFoundTexts();

	return (
		<Button variant="outline" nativeButton={false} render={<Link to="/" />}>
			<HouseIcon />
			{texts.home}
		</Button>
	);
};
