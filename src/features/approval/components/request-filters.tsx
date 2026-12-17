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

/** Filter yang sama di antrian dan riwayat: jenis, tim, tanggal, dan urutan */
export type BaseRequestFilter = Pick<QueueFilter, "type" | "team" | "date" | "range"> & {
  sort: string;
};

const TYPE_ORDER: AbsenceKind[] = ["annual", "sick", "late", "wfh"];

type RequestFiltersProps<F extends BaseRequestFilter> = {
  requests: ApprovalRequest[];
  teams: string[];
  value: F;
  onChange: (value: F) => void;
  ctx: { now: Date; overdueAfterDays: number };
  /** Filter ketiga: status antrian (09u) atau keputusan (14d). Nilainya dibaca dari `value[key]` */
  statusFilter: FilterDefinition;
  sortFilter: FilterDefinition;
};

/** Baris filter antrian dan riwayat approval (Figma 09f–09u, 14b, 14d). */
export function RequestFilters<F extends BaseRequestFilter>({
  requests,
  teams,
  value,
  onChange,
  ctx,
  statusFilter,
  sortFilter,
}: RequestFiltersProps<F>) {
  /** Jumlah pengajuan untuk satu pilihan filter, tanpa filter lain */
  const option = (key: "type" | "team" | "date", optionValue: string, label: string) => ({
    value: optionValue,
    label,
    count: requests.filter((r) => matches(r, { ...DEFAULT_QUEUE_FILTER, [key]: optionValue }, ctx))
      .length,
  });
  const statusValue = String((value as Record<string, unknown>)[statusFilter.key] ?? "all");
  const update = (next: Record<string, string>) => onChange({ ...value, ...next });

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
    statusFilter,
  ];

  return (
    <div className="flex flex-col gap-2.5 lg:flex-row lg:flex-wrap">
      <FilterBar
        label="Filters"
        filters={filters}
        value={{ type: value.type, team: value.team, [statusFilter.key]: statusValue }}
        onChange={update}
      />
      <RangeFilterChip
        name="Date"
        label={dateFilterLabel(value)}
        options={(["any", "this_week", "next_30"] as const).map((date) =>
          option("date", date, DATE_LABEL[date]),
        )}
        value={value.date}
        onSelect={(date) => onChange({ ...value, date: date as F["date"], range: null })}
        range={value.range ?? { start: ctx.now, end: ctx.now }}
        onApplyRange={(range) => onChange({ ...value, date: "custom", range })}
      />
      <FilterBar
        label="Sort"
        filters={[sortFilter]}
        value={{ sort: value.sort }}
        onChange={update}
      />
    </div>
  );
}
