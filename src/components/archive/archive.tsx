import { useTranslation } from "react-i18next";

import { getIssueYears } from "@/lib/issues/get-issue-years";
import { ArchiveYearSection } from "./archive-year-section";

export const Archive = () => {
  const { t } = useTranslation("archive");
  const years = getIssueYears().toSorted((a, b) => b.year - a.year);

  return (
    <div className="flex flex-col gap-10">
      <h1 className="text-3xl font-bold">{t("title")}</h1>
      {years.length === 0 ? <p className="text-muted-foreground">{t("empty")}</p> : null}
      {years.map(({ year, issues }) => (
        <ArchiveYearSection issues={issues} key={year} year={year} />
      ))}
    </div>
  );
};
