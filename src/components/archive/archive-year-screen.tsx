import { useParams } from "@tanstack/react-router";

import { ArchiveYear } from "./archive-year";
import { yearParamSchema } from "./year-param-schema";

export const ArchiveYearScreen = () => {
  const { year } = useParams({ from: "/archive/$year" });
  const parsed = yearParamSchema.safeParse(year);
  return <ArchiveYear year={parsed.success ? parsed.data : Number.NaN} />;
};
