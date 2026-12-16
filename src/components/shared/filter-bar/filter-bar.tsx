"use client";

import { cn } from "@/lib/utils";
import { CHIP_CLASS, FilterChip, type FilterDefinition } from "./filter-chip";

type FilterValues = Record<string, string>;

type FilterBarProps = {
  filters: FilterDefinition[];
  /** Nilai terpilih per `key` filter. Key yang kosong dianggap opsi pertama. */
  value: FilterValues;
  onChange: (value: FilterValues) => void;
  label?: string;
  resetLabel?: string;
};

function defaultValueOf(filter: FilterDefinition) {
  return filter.options[0]?.value ?? "";
}

/** Deretan chip filter (status, jenis, periode, tim) plus tombol reset saat ada filter aktif. */
export function FilterBar({
  filters,
  value,
  onChange,
  label = "Filters",
  resetLabel = "Reset filter",
}: FilterBarProps) {
  const valueOf = (filter: FilterDefinition) => value[filter.key] ?? defaultValueOf(filter);
  const isFiltered = filters.some((filter) => valueOf(filter) !== defaultValueOf(filter));

  const reset = () =>
    onChange(Object.fromEntries(filters.map((filter) => [filter.key, defaultValueOf(filter)])));

  return (
    <div role="group" aria-label={label} className="flex gap-2.5 overflow-x-auto">
      {filters.map((filter) => (
        <FilterChip
          key={filter.key}
          filter={filter}
          value={valueOf(filter)}
          onChange={(next) => onChange({ ...value, [filter.key]: next })}
        />
      ))}
      {isFiltered ? (
        <button type="button" onClick={reset} className={cn(CHIP_CLASS, "px-4.5")}>
          {resetLabel}
        </button>
      ) : null}
    </div>
  );
}
