"use client";

import {
  FilterChip,
  ResetFilterButton,
  type FilterDefinition,
} from "@/components/shared/filter-bar";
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

/** Baris filter antrian dan riwayat approval, gaya solid: Type, Team, Date, Status, Sort (Figma 09f–09u, 14b, 14d). */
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

  const typeFilter: FilterDefinition = {
    key: "type",
    label: "Type",
    description: "Filters by leave or permit type.",
    options: [
      option("type", "all", "All types"),
      ...TYPE_ORDER.map((type) => option("type", type, ABSENCE_KIND_LABEL[type])),
      {
        ...option("type", "cancellation", "Cancellation requests"),
        chipLabel: "Type: Cancellation",
      },
    ],
  };
  const teamFilter: FilterDefinition = {
    key: "team",
    label: "Team",
    description: "Filters by employee team.",
    options: [option("team", "all", "All teams"), ...teams.map((t) => option("team", t, t))],
  };
  // Urutan tidak dihitung sebagai filter: reset mempertahankan urutan yang dipilih
  const filtered =
    value.type !== "all" || value.team !== "all" || statusValue !== "all" || value.date !== "any";
  const chip = (filter: FilterDefinition, current: string) => (
    <FilterChip
      key={filter.key}
      variant="solid"
      filter={filter}
      value={current}
      onChange={(next) => update({ [filter.key]: next })}
    />
  );

  return (
    <div role="group" aria-label="Filters" className="flex flex-wrap items-center gap-2">
      {chip(typeFilter, value.type)}
      {chip(teamFilter, value.team)}
      <RangeFilterChip
        variant="solid"
        name="Date"
        description="Filters by requested leave dates."
        label={dateFilterLabel(value)}
        options={(["any", "this_week", "next_30"] as const).map((date) =>
          option("date", date, DATE_LABEL[date]),
        )}
        value={value.date}
        onSelect={(date) => onChange({ ...value, date: date as F["date"], range: null })}
        range={value.range ?? { start: ctx.now, end: ctx.now }}
        onApplyRange={(range) => onChange({ ...value, date: "custom", range })}
      />
      {chip(statusFilter, statusValue)}
      {chip(sortFilter, value.sort)}
      {filtered ? (
        <ResetFilterButton
          variant="solid"
          onClick={() =>
            update({ type: "all", team: "all", date: "any", [statusFilter.key]: "all" })
          }
        />
      ) : null}
    </div>
  );
}
