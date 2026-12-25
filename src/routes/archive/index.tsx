import { createFileRoute } from "@tanstack/react-router";

import { Archive } from "@/components/archive/archive";

export const Route = createFileRoute("/archive/")({ component: Archive });
