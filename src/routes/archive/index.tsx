import { createFileRoute } from "@tanstack/react-router";

import { Archive } from "@/components/archive/archive";
import { buildArchiveHead } from "@/components/archive/build-archive-head";

export const Route = createFileRoute("/archive/")({
  component: Archive,
  head: buildArchiveHead,
});
