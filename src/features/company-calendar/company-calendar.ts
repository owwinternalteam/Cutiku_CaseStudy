import type { PillTone } from "@/components/shared/pill";
import type { TeamAbsenceType, TeamCalendar } from "@/features/team-calendar";
import { addDays, toDateKey } from "@/lib/calendar";
import { formatDateRange, formatShortDate } from "@/lib/format";
import type { CompanyAbsence, CompanyAbsenceType, CompanyCalendar } from "./types";

export const TYPE_LABEL: Record<CompanyAbsenceType, string> = {
  annual: "Annual leave",
  sick: "Sick leave",
  special: "Special leave",
  wfh: "WFH",
  late: "Late arrival",
  early: "Early leave",
};

export const TYPE_TONE: Record<CompanyAbsenceType, PillTone> = {
  annual: "annual",
  sick: "sick",
  special: "annual",
  wfh: "wfh",
  late: "late",
  early: "late",
};

/** Warna dan label di kalender: cuti apa pun tampil sebagai "Leave" */
const TEAM_TYPE: Record<CompanyAbsenceType, TeamAbsenceType> = {
  annual: "leave",
  sick: "leave",
  special: "leave",
  wfh: "wfh",
  late: "late",
  early: "early",
};

/** Filter jenis (Figma 10j): telat dan pulang cepat digabung */
export type TypeFilter = "all" | "annual" | "sick" | "wfh" | "late";
export type CalendarFilter = { type: TypeFilter; team: string };

function matchesType(absence: CompanyAbsence, type: TypeFilter): boolean {
  if (type === "all") return true;
  if (type === "late") return absence.type === "late" || absence.type === "early";
  return absence.type === type;
}

/** Pengajuan yang lolos filter tim dan jenis */
export function filterAbsences(calendar: CompanyCalendar, filter: CalendarFilter) {
  const teamOf = new Map(calendar.employees.map((e) => [e.id, e.team]));
  return calendar.absences.filter(
    (a) =>
      (filter.team === "all" || teamOf.get(a.employeeId) === filter.team) &&
      matchesType(a, filter.type),
  );
}

/**
 * Data dalam bentuk kalender tim (K-09), supaya grid bulan dan tampilan List
 * bisa memakai komponen yang sama. Sudah disaring tim dan jenis.
 */
export function toTeamCalendar(calendar: CompanyCalendar, filter: CalendarFilter): TeamCalendar {
  const employees = calendar.employees.filter(
    (e) => filter.team === "all" || e.team === filter.team,
  );
  return {
    teamName: filter.team === "all" ? "All teams" : filter.team,
    members: employees.map((e) => ({ id: e.id, name: e.name, subtitle: e.team })),
    absences: filterAbsences(calendar, filter).map((a) => ({
      id: a.id,
      memberId: a.employeeId,
      type: TEAM_TYPE[a.type],
      start: a.start,
      end: a.end,
      ...(a.pending ? { pending: true } : {}),
    })),
    holidays: calendar.holidays,
  };
}

/** Jumlah pengajuan per opsi filter jenis, di dalam tim yang dipilih (Figma 10j) */
export function typeCounts(calendar: CompanyCalendar, team: string): Record<TypeFilter, number> {
  const types: TypeFilter[] = ["all", "annual", "sick", "wfh", "late"];
  return Object.fromEntries(
    types.map((type) => [type, filterAbsences(calendar, { type, team }).length]),
  ) as Record<TypeFilter, number>;
}

/** Senin minggu ini */
export function startOfWeek(date: Date): Date {
  return addDays(date, -((date.getDay() + 6) % 7));
}

/** "30 Nov – 6 Dec 2026" */
export function weekLabel(weekStart: Date): string {
  return formatDateRange(weekStart, addDays(weekStart, 6));
}

/** "6 people out · 3 leave · 2 WFH · 1 late arrival" (Figma 10c) */
export function dayOutSummary(absences: CompanyAbsence[]): string {
  const count = (types: CompanyAbsenceType[]) =>
    absences.filter((a) => types.includes(a.type)).length;
  const parts = [
    [count(["annual", "sick", "special"]), "leave"],
    [count(["wfh"]), "WFH"],
    [count(["late", "early"]), "late arrival"],
  ] as const;
  const people = `${absences.length} ${absences.length === 1 ? "person" : "people"} out`;
  return [people, ...parts.filter(([n]) => n > 0).map(([n, label]) => `${n} ${label}`)].join(" · ");
}

/** Baris CSV per pengajuan di bulan ini (menu Export, Figma 10i) */
export function calendarCsv(
  calendar: CompanyCalendar,
  absences: CompanyAbsence[],
): [string[], (string | number)[][]] {
  const people = new Map(calendar.employees.map((e) => [e.id, e]));
  return [
    ["Employee", "Team", "Type", "Start", "End", "Workdays", "Status"],
    absences.map((a) => [
      people.get(a.employeeId)?.name ?? "",
      people.get(a.employeeId)?.team ?? "",
      TYPE_LABEL[a.type],
      formatShortDate(a.start),
      formatShortDate(a.end),
      a.workdays,
      a.pending ? "Pending" : "Approved",
    ]),
  ];
}

/** File iCal (.ics) untuk dimasukkan ke kalender lain: satu acara seharian per pengajuan */
export function calendarIcs(calendar: CompanyCalendar, absences: CompanyAbsence[]): string {
  const people = new Map(calendar.employees.map((e) => [e.id, e]));
  const day = (date: Date) => toDateKey(date).replaceAll("-", "");
  const events = absences.flatMap((a) => [
    "BEGIN:VEVENT",
    `UID:${a.id}@cutiku`,
    `DTSTART;VALUE=DATE:${day(a.start)}`,
    `DTEND;VALUE=DATE:${day(addDays(a.end, 1))}`,
    `SUMMARY:${people.get(a.employeeId)?.name ?? ""} · ${TYPE_LABEL[a.type]}${a.pending ? " (pending)" : ""}`,
    "END:VEVENT",
  ]);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Cutiku//Company calendar//EN",
    ...events,
    "END:VCALENDAR",
  ].join("\r\n");
}

/** Pengajuan yang menyentuh rentang tanggal (untuk ekspor bulan atau minggu yang dilihat) */
export function absencesBetween(absences: CompanyAbsence[], start: Date, end: Date) {
  // Bandingkan per tanggal, bukan jam: tanggal dari server ber-zona UTC (Vercel) tiba di browser
  // sebagai 07:00 WIB, sehingga cuti yang mulai di hari itu sempat tidak terhitung
  const [from, to] = [toDateKey(start), toDateKey(end)];
  return absences.filter((a) => toDateKey(a.start) <= to && toDateKey(a.end) >= from);
}

/** Siapa yang off di hari itu. Sabtu/Minggu kosong karena bukan hari kerja. */
export function absencesOn(absences: CompanyAbsence[], date: Date) {
  const weekend = date.getDay() === 0 || date.getDay() === 6;
  return weekend ? [] : absencesBetween(absences, date, date);
}

const SHORT_LABEL: Record<CompanyAbsenceType, string> = {
  annual: "Annual",
  sick: "Sick",
  special: "Special",
  wfh: "WFH",
  late: "Late",
  early: "Early",
};

/** Teks pill di minggu: "Annual leave", "Late · 10:00", "Annual · pending" (Figma 10f) */
export function absencePillLabel(absence: CompanyAbsence): string {
  if (absence.pending) return `${SHORT_LABEL[absence.type]} · pending`;
  return absence.time ? `${SHORT_LABEL[absence.type]} · ${absence.time}` : TYPE_LABEL[absence.type];
}
