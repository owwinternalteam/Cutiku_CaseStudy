"use client";

import { useId } from "react";
import type { DurationUnit } from "@/domain/duration-unit";
import { SegmentedTabs } from "./segmented-tabs";

type DurationUnitSelectProps = {
  value: DurationUnit;
  onChange: (value: DurationUnit) => void;
  /** false = pilihan setengah hari dinonaktifkan (pakai `isHalfDayAllowed` dari domain) */
  halfDayAllowed: boolean;
  label?: string;
};

const OPTIONS: { value: DurationUnit; label: string }[] = [
  { value: "full_day", label: "Full day" },
  { value: "half_day_morning", label: "Half day (morning)" },
  { value: "half_day_afternoon", label: "Half day (afternoon)" },
];

/** Pilihan hari penuh / setengah hari pagi / setengah hari siang di form pengajuan (Figma 04). */
export function DurationUnitSelect({
  value,
  onChange,
  halfDayAllowed,
  label = "Duration unit",
}: DurationUnitSelectProps) {
  const hintId = useId();
  return (
    <div className="flex flex-col gap-2">
      <span className="text-caption text-text-secondary">{label}</span>
      <SegmentedTabs
        kind="radio"
        label={label}
        describedBy={hintId}
        value={value}
        onChange={onChange}
        tabs={OPTIONS.map((option) => ({
          ...option,
          disabled: option.value !== "full_day" && !halfDayAllowed,
        }))}
      />
      <p id={hintId} className="text-caption text-text-secondary">
        Half day is only available for 1-day requests.
      </p>
    </div>
  );
}
