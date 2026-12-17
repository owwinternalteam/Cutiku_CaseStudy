"use client";

import { Calendar } from "lucide-react";
import { useId } from "react";
import { DateField, DateRangePicker } from "@/components/shared/date-range-picker";
import { FormField } from "@/components/shared/form-field";
import { SelectMenu } from "@/components/shared/select-menu";
import { formatShortDate } from "@/lib/format";
import { ARRIVAL_TIME_OPTIONS, LEAVE_TIME_OPTIONS } from "../request-form-options";
import { isPermitType, type RequestFormState } from "../request-form-state";

type RequestDateFieldsProps = {
  state: RequestFormState;
  onPatch: (patch: Partial<RequestFormState>) => void;
  /** Tanggal selesai otomatis (cuti khusus, melahirkan). `null` = diisi sendiri */
  autoEndDate: Date | undefined | null;
  holidays: Date[];
  teamOff: Date[];
  minDate: Date;
};

/** Kotak tanggal selesai yang dihitung sendiri: tidak bisa diklik (Figma 04k, 04l) */
function AutoEndDate({ value }: { value: Date | undefined }) {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <span id={id} className="text-caption text-text-secondary">
        End date
      </span>
      <p
        aria-labelledby={id}
        className="bg-surface-control rounded-control text-body flex h-12 items-center gap-2 px-4"
      >
        <span className={value ? "text-text-primary flex-1" : "text-text-placeholder flex-1"}>
          {value ? `${formatShortDate(value)} (auto)` : "Filled in automatically"}
        </span>
        <Calendar className="text-icon-secondary size-4" strokeWidth={2.25} aria-hidden />
      </p>
    </div>
  );
}

/** Baris tanggal: rentang (cuti, WFH), satu tanggal + jam (izin), atau selesai otomatis. */
export function RequestDateFields({
  state,
  onPatch,
  autoEndDate,
  holidays,
  teamOff,
  minDate,
}: RequestDateFieldsProps) {
  const timeId = useId();
  const marks = { holidays, teamOff, minDate };
  const setStart = (startDate: Date) => onPatch({ startDate });

  if (isPermitType(state.type)) {
    const late = state.type === "late";
    return (
      <div className="flex flex-col gap-2 sm:flex-row">
        <DateField label="Date" value={state.startDate} onChange={setStart} {...marks} />
        <div className="min-w-0 flex-1">
          <FormField
            label={late ? "Expected arrival time" : "Expected leave time"}
            htmlFor={timeId}
          >
            <SelectMenu
              id={timeId}
              variant="filled"
              value={state.time ?? ""}
              onChange={(time) => onPatch({ time })}
              options={late ? ARRIVAL_TIME_OPTIONS : LEAVE_TIME_OPTIONS}
              placeholder="Select time"
            />
          </FormField>
        </div>
      </div>
    );
  }
  if (autoEndDate !== null) {
    return (
      <div className="flex flex-col gap-2 sm:flex-row">
        <DateField label="Start date" value={state.startDate} onChange={setStart} {...marks} />
        <AutoEndDate value={autoEndDate} />
      </div>
    );
  }
  return (
    <DateRangePicker
      value={{ start: state.startDate, end: state.endDate }}
      onChange={(range) => onPatch({ startDate: range.start, endDate: range.end })}
      startLabel={state.group === "wfh" ? "Date" : "Start date"}
      {...marks}
    />
  );
}
