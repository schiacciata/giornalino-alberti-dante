import { createFileRoute } from "@tanstack/react-router";

import { ReaderScreen } from "@/components/reader/reader-screen";

export const Route = createFileRoute("/issues/$year/$slug")({ component: ReaderScreen });
