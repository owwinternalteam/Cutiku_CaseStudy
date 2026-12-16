"use client";

import { useState } from "react";
import { FilterBar } from "@/components/shared/filter-bar";
import type { ActivityEntry, ActivityKind } from "../types";
import { ActivityLog } from "./activity-log";

const KIND_OPTIONS: { value: "all" | ActivityKind; label: string }[] = [
  { value: "all", label: "All activity" },
  { value: "request", label: "Requests" },
  { value: "balance", label: "Balance changes" },
  { value: "wfh", label: "WFH allowance" },
  { value: "allowance", label: "Annual allowance" },
  { value: "profile", label: "Profile & account" },
];

type ActivityTabProps = { employeeId: string; activity: ActivityEntry[] };

/** Tab riwayat aktivitas satu karyawan dengan filter jenis dan tahun (Figma 13h, A-13). */
export function ActivityTab({ employeeId, activity }: ActivityTabProps) {
  const own = activity.filter((entry) => entry.employeeId === employeeId);
  const years = [...new Set(own.map((entry) => entry.at.getFullYear()))].sort((a, b) => b - a);
  const [filter, setFilter] = useState<Record<string, string>>({});
  const kind = filter.kind ?? "all";
  const year = filter.year ?? "all";
  const visible = own.filter(
    (entry) =>
      (kind === "all" || entry.kind === kind) &&
      (year === "all" || entry.at.getFullYear() === Number(year)),
  );

  return (
    <div className="flex flex-col gap-5 overflow-y-auto p-6">
      <FilterBar
        label="Activity filters"
        value={filter}
        onChange={setFilter}
        filters={[
          { key: "kind", label: "Activity type", options: KIND_OPTIONS },
          {
            key: "year",
            label: "Year",
            options: [
              { value: "all", label: "All years" },
              ...years.map((value) => ({ value: String(value), label: String(value) })),
            ],
          },
        ]}
      />
      <ActivityLog entries={visible} />
    </div>
  );
}
