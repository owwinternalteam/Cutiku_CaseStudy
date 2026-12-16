"use client";

import { FilterBar, type FilterDefinition } from "@/components/shared/filter-bar";
import { RangeFilterChip } from "@/components/shared/range-filter-chip";
import {
  DATE_LABEL,
  dateFilterLabel,
  DEFAULT_QUEUE_FILTER,
  matches,
  type QueueFilter,
} from "../approval-queue";
import { ABSENCE_KIND_LABEL } from "../constants";
import type { AbsenceKind, ApprovalRequest } from "../types";

type FilterKey = Exclude<keyof QueueFilter, "sort" | "range">;

const TYPE_ORDER: AbsenceKind[] = ["annual", "sick", "late", "wfh"];

const SORT_FILTER: FilterDefinition = {
  key: "sort",
  label: "Sort",
  options: [
    { value: "nearest_start", label: "Sort: Nearest start date" },
    { value: "longest_waiting", label: "Sort: Longest waiting first" },
    { value: "newest", label: "Sort: Newest submitted" },
  ],
};

type QueueFiltersProps = {
  requests: ApprovalRequest[];
  teams: string[];
  value: QueueFilter;
  onChange: (value: QueueFilter) => void;
  ctx: { now: Date; overdueAfterDays: number };
};

/** Filter jenis, tim, status, tanggal (pilihan cepat + rentang bebas), dan urutan antrian (Figma 09f–09u). */
export function QueueFilters({ requests, teams, value, onChange, ctx }: QueueFiltersProps) {
  /** Jumlah pengajuan untuk satu pilihan filter, tanpa filter lain */
  const count = (key: FilterKey, option: string) =>
    requests.filter((r) => matches(r, { ...DEFAULT_QUEUE_FILTER, [key]: option }, ctx)).length;
  const option = (key: FilterKey, optionValue: string, label: string) => ({
    value: optionValue,
    label,
    count: count(key, optionValue),
  });
  const days = ctx.overdueAfterDays;

  const filters: FilterDefinition[] = [
    {
      key: "type",
      label: "Type",
      options: [
        option("type", "all", "All types"),
        ...TYPE_ORDER.map((type) => option("type", type, ABSENCE_KIND_LABEL[type])),
        option("type", "cancellation", "Cancellation requests"),
      ],
    },
    {
      key: "team",
      label: "Team",
      options: [option("team", "all", "All teams"), ...teams.map((t) => option("team", t, t))],
    },
    {
      key: "status",
      label: "Status",
      options: [
        option("status", "all", "Status: All"),
        option("status", "waiting", `Waiting ≤ ${days} days`),
        option("status", "overdue", `Waiting > ${days} days`),
        option("status", "cancellation", "Cancellation requests"),
      ],
    },
  ];

  const update = (next: Record<string, string>) => onChange({ ...value, ...next } as QueueFilter);

  return (
    <div className="flex flex-col gap-2.5 lg:flex-row lg:flex-wrap">
      <FilterBar
        label="Queue filters"
        filters={filters}
        value={{ type: value.type, team: value.team, status: value.status }}
        onChange={update}
      />
      <RangeFilterChip
        name="Date"
        label={dateFilterLabel(value)}
        options={(["any", "this_week", "next_30"] as const).map((date) =>
          option("date", date, DATE_LABEL[date]),
        )}
        value={value.date}
        onSelect={(date) => onChange({ ...value, date: date as QueueFilter["date"], range: null })}
        range={value.range ?? { start: ctx.now, end: ctx.now }}
        onApplyRange={(range) => onChange({ ...value, date: "custom", range })}
      />
      <FilterBar
        label="Sort queue"
        filters={[SORT_FILTER]}
        value={{ sort: value.sort }}
        onChange={update}
      />
    </div>
  );
}
