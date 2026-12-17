"use client";

import { RangeFilterChip } from "@/components/shared/range-filter-chip";
import { findPreset, periodLabel, type PeriodPreset } from "../report";
import type { DateRange } from "../types";

type PeriodPickerProps = {
  value: DateRange;
  presets: PeriodPreset[];
  /** Pilihan cepat bawaan halaman: chip putih. Selain itu chip hitam */
  defaultKey: string;
  onChange: (range: DateRange) => void;
};

/** Chip "Period: …" gaya solid: pilihan cepat dan rentang bebas (Figma 14c). */
export function PeriodPicker({ value, presets, defaultKey, onChange }: PeriodPickerProps) {
  const selected = findPreset(value, presets);
  return (
    <RangeFilterChip
      alwaysShowName
      defaultValue={defaultKey}
      name="Period"
      description="Counts approved requests in this period."
      label={periodLabel(value, presets)}
      options={presets.map((preset) => ({
        value: preset.key,
        label: preset.label,
        caption: preset.caption,
      }))}
      value={selected?.key ?? "custom"}
      onSelect={(key) => {
        const preset = presets.find((item) => item.key === key);
        if (preset) onChange(preset.range);
      }}
      range={value}
      onApplyRange={onChange}
    />
  );
}
