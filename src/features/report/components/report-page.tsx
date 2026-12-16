"use client";

import { SearchX } from "lucide-react";
import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { FilterBar } from "@/components/shared/filter-bar";
import { PageHeader } from "@/components/shared/page-header";
import { SegmentedTabs } from "@/components/shared/segmented-tabs";
import { Button } from "@/components/ui/button";
import { downloadCsv, toCsv } from "@/lib/csv";
import { toast } from "@/lib/toast";
import {
  byEmployee,
  byType,
  filterRecords,
  periodPresets,
  summarize,
  TYPE_LABEL,
  type ReportFilter,
} from "../report";
import { employeeReportCsv, typeReportCsv } from "../report-csv";
import type { ReportData, ReportLeaveType } from "../types";
import { EmployeeReportTable } from "./employee-report-table";
import { PeriodPicker } from "./period-picker";
import { ReportMetrics } from "./report-metrics";
import { TypeReportTable } from "./type-report-table";

type ReportView = "employee" | "type";

const VIEWS: { value: ReportView; label: string }[] = [
  { value: "employee", label: "By employee" },
  { value: "type", label: "By type" },
];
const NOTE = "All numbers in workdays; holidays & collective leave excluded.";

type ReportPageProps = { data: ReportData; today: Date };

/** Isi halaman rekap cuti dan ekspor CSV (A-14, frame Figma 14–14e). */
export function ReportPage({ data, today }: ReportPageProps) {
  const presets = periodPresets(today);
  const defaults: ReportFilter = { range: presets[2]!.range, type: "all", team: "all" };
  const [filter, setFilter] = useState<ReportFilter>(defaults);
  const [view, setView] = useState<ReportView>("employee");

  const teamOf = (id: string) => data.employees.find((employee) => employee.id === id)?.team;
  const records = filterRecords(data.records, filter, teamOf);
  const employees = data.employees.filter((e) => filter.team === "all" || e.team === filter.team);
  const summary = summarize(records);
  const employeeRows = byEmployee(employees, records);
  const typeRows = byType(records);

  function exportCsv() {
    const [headers, rows] =
      view === "employee" ? employeeReportCsv(employeeRows) : typeReportCsv(typeRows);
    downloadCsv(`leave-report-${view}.csv`, toCsv(headers, rows));
    toast.success("CSV file is downloading.");
  }

  return (
    <>
      <PageHeader
        title="Leave report"
        description="Days per employee and type. Export CSV for payroll."
        actions={
          <Button onClick={exportCsv} disabled={records.length === 0}>
            Export CSV
          </Button>
        }
      />
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2.5">
          <PeriodPicker
            value={filter.range}
            presets={presets}
            onChange={(range) => setFilter({ ...filter, range })}
          />
          <FilterBar
            label="Report filters"
            value={{ type: filter.type, team: filter.team }}
            onChange={(next) =>
              setFilter({
                ...filter,
                type: (next.type ?? "all") as ReportFilter["type"],
                team: next.team ?? "all",
              })
            }
            filters={[
              {
                key: "type",
                label: "Type",
                options: [
                  { value: "all", label: "Type: All" },
                  ...(Object.keys(TYPE_LABEL) as ReportLeaveType[]).map((type) => ({
                    value: type,
                    label: TYPE_LABEL[type],
                  })),
                ],
              },
              {
                key: "team",
                label: "Team",
                options: [
                  { value: "all", label: "Team: All" },
                  ...data.teams.map((team) => ({ value: team, label: team })),
                ],
              },
            ]}
          />
        </div>
        <div className="self-start">
          <SegmentedTabs label="Report view" tabs={VIEWS} value={view} onChange={setView} />
        </div>
      </div>

      {records.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No data for this period."
          description="Try a different period, or reset the type and team filters."
          action={{ label: "Reset filters", onClick: () => setFilter(defaults) }}
        />
      ) : (
        <>
          <ReportMetrics summary={summary} />
          {view === "employee" ? (
            <EmployeeReportTable rows={employeeRows} />
          ) : (
            <TypeReportTable rows={typeRows} />
          )}
          <p className="text-caption text-text-secondary">
            {view === "employee"
              ? `${NOTE} Late / early days are also counted in Annual. Balance left = after pending requests. ${employees.length} employees.`
              : `${NOTE} Share = part of the ${summary.leaveTaken} leave days (annual, sick, special, unpaid).`}
          </p>
        </>
      )}
    </>
  );
}
