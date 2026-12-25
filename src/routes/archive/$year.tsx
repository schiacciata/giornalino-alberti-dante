import { createFileRoute } from "@tanstack/react-router";

import { ArchiveYearScreen } from "@/components/archive/archive-year-screen";
import { buildArchiveYearHead } from "@/components/archive/build-archive-year-head";

export const Route = createFileRoute("/archive/$year")({
  component: ArchiveYearScreen,
  head: buildArchiveYearHead,
});
