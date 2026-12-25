import { createFileRoute } from "@tanstack/react-router";

import { ArchiveYearScreen } from "@/components/archive/archive-year-screen";

export const Route = createFileRoute("/archive/$year")({ component: ArchiveYearScreen });
