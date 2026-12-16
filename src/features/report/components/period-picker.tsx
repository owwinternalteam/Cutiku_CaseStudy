"use client";

import { RangeFilterChip } from "@/components/shared/range-filter-chip";
import { findPreset, periodLabel, type PeriodPreset } from "../report";
import type { DateRange } from "../types";

type PeriodPickerProps = {
  value: DateRange;
  presets: PeriodPreset[];
  onChange: (range: DateRange) => void;
};

/** Chip "Period: …" yang membuka pilihan cepat dan rentang bebas (Figma 14c). */
export function PeriodPicker({ value, presets, onChange }: PeriodPickerProps) {
  const selected = findPreset(value, presets);
  return (
    <RangeFilterChip
      name="Period"
      label={`Period: ${periodLabel(value, presets)}`}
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
