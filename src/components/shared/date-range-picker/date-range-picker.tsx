"use client";

import { isBeforeDay } from "@/lib/calendar";
import { DateField } from "./date-field";
import type { CalendarMarks } from "./month-calendar";

type DateRange = { start?: Date; end?: Date };

type DateRangePickerProps = Omit<CalendarMarks, "minDate"> & {
  value: DateRange;
  onChange: (value: DateRange) => void;
  /** Tanggal paling awal yang boleh dipilih untuk tanggal mulai */
  minDate?: Date;
  startLabel?: string;
  endLabel?: string;
};

/**
 * Dua kolom tanggal mulai–selesai (form pengajuan, Figma 04f).
 * Tanggal selesai tidak bisa sebelum tanggal mulai; kalau mulai digeser melewati selesai, selesai dikosongkan.
 */
export function DateRangePicker({
  value,
  onChange,
  minDate,
  startLabel = "Start date",
  endLabel = "End date",
  ...marks
}: DateRangePickerProps) {
  function handleStart(start: Date) {
    const keepEnd = value.end && !isBeforeDay(value.end, start);
    onChange(keepEnd ? { start, end: value.end } : { start });
  }

  const endMin = value.start ?? minDate;

  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <DateField
        label={startLabel}
        value={value.start}
        onChange={handleStart}
        {...marks}
        {...(minDate ? { minDate } : {})}
      />
      <DateField
        label={endLabel}
        value={value.end}
        onChange={(end) => onChange({ ...value, end })}
        {...marks}
        {...(endMin ? { minDate: endMin } : {})}
      />
    </div>
  );
}
