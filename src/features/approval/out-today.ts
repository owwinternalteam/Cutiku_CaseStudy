import {
  absencesOn,
  TYPE_LABEL,
  type CompanyAbsenceType,
  type CompanyCalendar,
} from "@/features/company-calendar";
import { isBeforeDay } from "@/lib/calendar";
import { formatShortDate } from "@/lib/format";
import { ABSENCE_KIND_LABEL } from "./constants";
import type { AbsenceKind, Absentee } from "./types";

/** Warna pill di dashboard: cuti khusus ikut cuti tahunan, pulang cepat ikut telat */
const KIND: Record<CompanyAbsenceType, AbsenceKind> = {
  annual: "annual",
  special: "annual",
  sick: "sick",
  late: "late",
  early: "late",
  wfh: "wfh",
};

type Absence = CompanyCalendar["absences"][number];

/** "Arrives 10:00", "Leaves 15:00", "until 4 Dec 2026", atau "Today" */
function absenceNote(absence: Absence, today: Date): string {
  if (absence.type === "late" && absence.time) return `Arrives ${absence.time}`;
  if (absence.type === "early" && absence.time) return `Leaves ${absence.time}`;
  return isBeforeDay(today, absence.end) ? `until ${formatShortDate(absence.end)}` : "Today";
}

/**
 * Yang tidak di kantor hari ini (A-01), dari kalender perusahaan yang sama dengan halaman
 * Kalender. Hanya yang sudah disetujui; pengajuan yang masih menunggu tidak dihitung.
 */
export function absenteesOn(calendar: CompanyCalendar, today: Date): Absentee[] {
  const employees = new Map(calendar.employees.map((e) => [e.id, e]));
  return absencesOn(calendar.absences, today).flatMap((absence) => {
    const employee = employees.get(absence.employeeId);
    if (!employee || absence.pending) return [];
    const kind = KIND[absence.type];
    const label = TYPE_LABEL[absence.type];
    return [
      {
        id: absence.id,
        name: employee.name,
        department: employee.team,
        kind,
        note: absenceNote(absence, today),
        ...(label === ABSENCE_KIND_LABEL[kind] ? {} : { label }),
        ...(employee.avatarSrc ? { avatarSrc: employee.avatarSrc } : {}),
      },
    ];
  });
}
