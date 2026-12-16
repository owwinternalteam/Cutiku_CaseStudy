import type { CalendarEvent } from "@/components/shared/calendar-month";
import type { PillTone } from "@/components/shared/pill";
import { addDays, toDateKey } from "@/lib/calendar";
import type { TeamAbsence, TeamAbsenceType, TeamCalendar, TeamMember } from "./types";

export type CalendarView = "grid" | "list";

export const ABSENCE_LABEL: Record<TeamAbsenceType, string> = {
  leave: "Leave",
  wfh: "WFH",
  late: "Late",
  early: "Early",
};

/** Warna kalender: pulang cepat ikut warna telat. */
const ABSENCE_KIND: Record<TeamAbsenceType, CalendarEvent["kind"]> = {
  leave: "leave",
  wfh: "wfh",
  late: "late",
  early: "late",
};

/** Warna pill (popover dan tampilan List) */
export const ABSENCE_TONE: Record<TeamAbsenceType, PillTone> = {
  leave: "annual",
  wfh: "wfh",
  late: "late",
  early: "late",
};

/** Huruf di batang tampilan List (Figma 07b): L cuti, W WFH, P izin telat/pulang cepat */
export const ABSENCE_LETTER: Record<TeamAbsenceType, string> = {
  leave: "L",
  wfh: "W",
  late: "P",
  early: "P",
};

/** "2026-12" untuk search param `month` */
export function toMonthParam(date: Date): string {
  return toDateKey(date).slice(0, 7);
}

/** Baca `?month=2026-12&view=list`. Nilai kosong/aneh jatuh ke bulan ini dan tampilan grid. */
export function parseCalendarParams(
  params: Record<string, string | string[] | undefined>,
  today: Date,
): { month: Date; view: CalendarView } {
  const match = typeof params.month === "string" ? /^(\d{4})-(\d{2})$/.exec(params.month) : null;
  const monthIndex = Number(match?.[2]) - 1;
  const month =
    match && monthIndex >= 0 && monthIndex < 12
      ? new Date(Number(match[1]), monthIndex, 1)
      : new Date(today.getFullYear(), today.getMonth(), 1);
  return { month, view: params.view === "list" ? "list" : "grid" };
}

function isWeekend(date: Date): boolean {
  return date.getDay() === 0 || date.getDay() === 6;
}

/** Hari kerja yang benar-benar off: akhir pekan dan hari libur dilewati. */
function absenceDays(absence: TeamAbsence, holidayKeys: Set<string>): Date[] {
  const days: Date[] = [];
  for (let day = absence.start; toDateKey(day) <= toDateKey(absence.end); day = addDays(day, 1)) {
    if (!isWeekend(day) && !holidayKeys.has(toDateKey(day))) days.push(day);
  }
  return days;
}

function firstName(member: TeamMember | undefined): string {
  return member?.name.split(" ")[0] ?? "";
}

/** Entri per hari untuk CalendarMonth, misalnya "Bagus · Leave". */
export function buildCalendarEvents(calendar: TeamCalendar): CalendarEvent[] {
  const holidayKeys = new Set(calendar.holidays.map((holiday) => toDateKey(holiday.date)));
  const members = new Map(calendar.members.map((member) => [member.id, member]));
  return calendar.absences.flatMap((absence) =>
    absenceDays(absence, holidayKeys).map((date) => ({
      id: `${absence.id}-${toDateKey(date)}`,
      date,
      label: `${firstName(members.get(absence.memberId))} · ${ABSENCE_LABEL[absence.type]}`,
      kind: ABSENCE_KIND[absence.type],
      pending: absence.pending,
    })),
  );
}

export type DayAbsence = { id: string; name: string; type: TeamAbsenceType; pending?: boolean };

/** Siapa saja yang off di tanggal `date`, urut sesuai daftar anggota (isi popover hari). */
export function listAbsencesOn(calendar: TeamCalendar, date: Date): DayAbsence[] {
  const key = toDateKey(date);
  const holidayKeys = new Set(calendar.holidays.map((holiday) => toDateKey(holiday.date)));
  return calendar.members.flatMap((member) =>
    calendar.absences
      .filter(
        (absence) =>
          absence.memberId === member.id &&
          absenceDays(absence, holidayKeys).some((day) => toDateKey(day) === key),
      )
      .map((absence) => ({
        id: absence.id,
        name: member.name,
        type: absence.type,
        pending: absence.pending,
      })),
  );
}

export type TimelineSegment = {
  id: string;
  type: TeamAbsenceType;
  pending?: boolean;
  /** Tanggal pertama di bulan ini (1–31) */
  startDay: number;
  /** Jumlah hari kalender yang ditutupi batang */
  span: number;
};

/** Batang per anggota untuk tampilan List, dipotong di batas bulan. */
export function buildTimelineSegments(
  absences: TeamAbsence[],
  memberId: string,
  month: Date,
): TimelineSegment[] {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const last = new Date(month.getFullYear(), month.getMonth() + 1, 0);
  return absences
    .filter((absence) => absence.memberId === memberId)
    .map((absence) => {
      const start = absence.start < first ? first : absence.start;
      const end = absence.end > last ? last : absence.end;
      return {
        id: absence.id,
        type: absence.type,
        pending: absence.pending,
        startDay: start.getDate(),
        span: end.getDate() - start.getDate() + 1,
      };
    })
    .filter((segment) => segment.span > 0);
}
