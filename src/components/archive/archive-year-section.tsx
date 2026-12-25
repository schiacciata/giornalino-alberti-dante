import { Link } from "@tanstack/react-router";
import { useId } from "react";

import { IssueGrid } from "@/components/issue/issue-grid";
import type { IssueYear } from "@/types/issue-year";

export const ArchiveYearSection = ({ year, issues }: IssueYear) => {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4">
      <h2 className="text-2xl font-semibold" id={headingId}>
        <Link
          className="underline-offset-4 hover:underline"
          params={{ year: String(year) }}
          to="/archive/$year"
        >
          {year}
        </Link>
      </h2>
      <IssueGrid issues={issues} />
    </section>
  );
};
