import type { DurationUnit } from "@/domain/duration-unit";
import { formatDays } from "@/lib/format";
import type { SpecialEvent } from "./request-form-state";
import type { RequestType } from "./types";

type Option<T extends string> = { value: T; label: string; description?: string };

/** Dropdown "Leave type" (Figma 04g). Baris saldo tahunan memakai saldo dari server */
export function leaveTypeOptions(annualAvailable: number): Option<RequestType>[] {
  return [
    {
      value: "annual",
      label: "Annual leave",
      description: `${formatDays(annualAvailable)} available · deducts balance`,
    },
    { value: "sick", label: "Sick leave", description: "Doctor's note required if >1 day" },
    {
      value: "special",
      label: "Special leave",
      description: "Fixed days per event (marriage, etc.)",
    },
    {
      value: "maternity",
      label: "Maternity leave",
      description: "3 months · doctor's letter required",
    },
    { value: "unpaid", label: "Unpaid leave", description: "Deducted from salary" },
  ];
}

// Belum ada di Figma: deskripsi jenis izin ditulis dari PRD (telat datang / pulang lebih awal)
export const PERMIT_TYPE_OPTIONS: Option<RequestType>[] = [
  { value: "late", label: "Late arrival", description: "Arrive after the start of work" },
  { value: "early_leave", label: "Early leave", description: "Leave before the end of work" },
];

const hours = (minutes: number) => {
  const value = minutes / 60;
  return `${value} ${value === 1 ? "hour" : "hours"}`;
};
const offset = (minutes: number) => (minutes < 60 ? `${minutes} min` : hours(minutes));
/** 510 → "08:30" */
const clock = (total: number) =>
  `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;

/** Jam datang (Figma 04h): 08:30–11:00, jam kerja mulai 08:00 */
export const ARRIVAL_TIME_OPTIONS: Option<string>[] = [30, 60, 90, 120, 150, 180].map((m) => {
  const value = clock(8 * 60 + m);
  return { value, label: value, description: `${offset(m)} after start` };
});

// Belum ada di Figma: jam pulang cepat dibuat sejajar dengan jam datang, jam kerja selesai 17:00
export const LEAVE_TIME_OPTIONS: Option<string>[] = [180, 150, 120, 90, 60, 30].map((m) => {
  const value = clock(17 * 60 - m);
  return { value, label: value, description: `${offset(m)} before end` };
});

/** Dropdown "Duration" untuk WFH (Figma 04i) */
export const WFH_DURATION_OPTIONS: Option<DurationUnit>[] = [
  { value: "full_day", label: "Full day", description: "Uses 1 WFH day" },
  {
    value: "half_day_morning",
    label: "Half day (morning)",
    description: "Uses ½ WFH day · in office from 13:00",
  },
  {
    value: "half_day_afternoon",
    label: "Half day (afternoon)",
    description: "Uses ½ WFH day · in office until 12:00",
  },
];

export function specialEventOptions(events: SpecialEvent[]): Option<string>[] {
  return events.map((event) => ({
    value: event.id,
    label: event.name,
    description: formatDays(event.days),
  }));
}
