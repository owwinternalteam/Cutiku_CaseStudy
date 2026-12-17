"use client";

import { cn } from "@/lib/utils";
import { CHIP_CLASS, FilterChip, type FilterDefinition, type FilterVariant } from "./filter-chip";

type FilterValues = Record<string, string>;

type FilterBarProps = {
  filters: FilterDefinition[];
  /** Nilai terpilih per `key` filter. Key yang kosong dianggap opsi pertama. */
  value: FilterValues;
  onChange: (value: FilterValues) => void;
  label?: string;
  resetLabel?: string;
  /** solid: chip aktif hitam dan reset berupa teks (halaman admin, Figma 09/10) */
  variant?: FilterVariant;
};

type ResetFilterButtonProps = {
  onClick: () => void;
  label?: string;
  variant?: FilterVariant;
};

/** Tombol "Reset filter": chip bergaris (outline) atau teks saja (solid, Figma 09/10). */
export function ResetFilterButton({
  onClick,
  label = "Reset filter",
  variant = "outline",
}: ResetFilterButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        variant === "solid"
          ? "text-body text-text-primary focus-visible:ring-ring shrink-0 rounded-xs px-2 whitespace-nowrap underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none"
          : cn(CHIP_CLASS, "px-4.5")
      }
    >
      {label}
    </button>
  );
}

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
  variant = "outline",
}: FilterBarProps) {
  const valueOf = (filter: FilterDefinition) => value[filter.key] ?? defaultValueOf(filter);
  const isFiltered = filters.some((filter) => valueOf(filter) !== defaultValueOf(filter));

  const reset = () =>
    onChange(Object.fromEntries(filters.map((filter) => [filter.key, defaultValueOf(filter)])));

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex overflow-x-auto", variant === "solid" ? "items-center gap-2" : "gap-2.5")}
    >
      {filters.map((filter) => (
        <FilterChip
          key={filter.key}
          filter={filter}
          value={valueOf(filter)}
          onChange={(next) => onChange({ ...value, [filter.key]: next })}
          variant={variant}
        />
      ))}
      {isFiltered ? (
        <ResetFilterButton onClick={reset} label={resetLabel} variant={variant} />
      ) : null}
    </div>
  );
}
