"use client";

import {
  FilterChip,
  ResetFilterButton,
  type FilterDefinition,
} from "@/components/shared/filter-bar";
import { findPreset, TYPE_LABEL, type PeriodPreset, type ReportFilter } from "../report";
import type { ReportLeaveType } from "../types";
import { PeriodPicker } from "./period-picker";

const TYPE_FILTER: FilterDefinition = {
  key: "type",
  label: "Type",
  description: "Filters by leave or permit type.",
  options: [
    { value: "all", label: "All types" },
    ...(Object.keys(TYPE_LABEL) as ReportLeaveType[]).map((type) => ({
      value: type,
      label: TYPE_LABEL[type],
    })),
  ],
};

type ReportFiltersProps = {
  value: ReportFilter;
  onChange: (value: ReportFilter) => void;
  /** Isi filter bawaan, dipakai "Reset filter" */
  defaults: ReportFilter;
  presets: PeriodPreset[];
  defaultPeriodKey: string;
  teams: string[];
};

/** Baris filter rekap gaya solid: Period, Type, Team, dan "Reset filter" saat ada yang diubah. */
export function ReportFilters({
  value,
  onChange,
  defaults,
  presets,
  defaultPeriodKey,
  teams,
}: ReportFiltersProps) {
  const teamFilter: FilterDefinition = {
    key: "team",
    label: "Team",
    description: "Filters by employee team.",
    options: [
      { value: "all", label: "All teams" },
      ...teams.map((team) => ({ value: team, label: team })),
    ],
  };
  const filtered =
    value.type !== "all" ||
    value.team !== "all" ||
    findPreset(value.range, presets)?.key !== defaultPeriodKey;

  return (
    <div role="group" aria-label="Report filters" className="flex flex-wrap items-center gap-2">
      <PeriodPicker
        value={value.range}
        presets={presets}
        defaultKey={defaultPeriodKey}
        onChange={(range) => onChange({ ...value, range })}
      />
      <FilterChip
        variant="solid"
        filter={TYPE_FILTER}
        value={value.type}
        onChange={(type) => onChange({ ...value, type: type as ReportFilter["type"] })}
      />
      <FilterChip
        variant="solid"
        filter={teamFilter}
        value={value.team}
        onChange={(team) => onChange({ ...value, team })}
      />
      {filtered ? <ResetFilterButton variant="solid" onClick={() => onChange(defaults)} /> : null}
    </div>
  );
}
