"use client";

import { useState } from "react";
import { DateField } from "@/components/shared/date-range-picker";
import { FIELD_BOX } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import type { DateRange } from "./range-filter-chip";

type CustomRangeFieldsProps = {
  /** Rentang awal isian */
  initial: DateRange;
  onApply: (range: DateRange) => void;
};

/** Isian "Custom range…" di `RangeFilterChip`: From, To, pesan kalau terbalik, dan Apply. */
export function CustomRangeFields({ initial, onApply }: CustomRangeFieldsProps) {
  const [custom, setCustom] = useState<DateRange>(initial);
  const invalid = custom.end < custom.start;
  return (
    <div className="flex flex-col gap-3 px-3 pt-3 pb-1">
      <DateField
        label="From"
        value={custom.start}
        className={`${FIELD_BOX} h-11`}
        onChange={(start) => setCustom({ ...custom, start })}
      />
      <DateField
        label="To"
        value={custom.end}
        className={`${FIELD_BOX} h-11`}
        onChange={(end) => setCustom({ ...custom, end })}
      />
      {invalid ? (
        <p role="alert" className="text-caption text-surface-danger">
          The end date is before the start date.
        </p>
      ) : null}
      <Button size="sm" className="self-end" disabled={invalid} onClick={() => onApply(custom)}>
        Apply
      </Button>
    </div>
  );
}
