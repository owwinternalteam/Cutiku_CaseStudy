import { toDateKey } from "@/lib/calendar";
import { formatSignedDays } from "@/lib/format";
import type { Holiday, HolidayKind, HolidaySummary } from "./types";

export const HOLIDAY_KIND_LABEL: Record<HolidayKind, string> = {
  public_holiday: "Public holiday",
  collective_leave: "Collective leave",
};

export const HOLIDAY_KINDS = Object.keys(HOLIDAY_KIND_LABEL) as HolidayKind[];

/** Filter tab di halaman hari libur: semua, atau satu jenis */
export type HolidayFilter = "all" | HolidayKind;

/** Tanggal di tahun `year`, urut dari yang paling awal */
export function holidaysInYear(holidays: Holiday[], year: number): Holiday[] {
  return holidays
    .filter((holiday) => holiday.date.getFullYear() === year)
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}

/** Jumlah tanggal per tab: { all: 25, public_holiday: 17, collective_leave: 8 } */
export function countHolidays(holidays: Holiday[]): Record<HolidayFilter, number> {
  const count = (kind: HolidayKind) => holidays.filter((holiday) => holiday.kind === kind).length;
  return {
    all: holidays.length,
    public_holiday: count("public_holiday"),
    collective_leave: count("collective_leave"),
  };
}

/** Tanggal yang namanya memuat `query` (huruf besar/kecil diabaikan). Kosong = semua */
export function filterHolidaysByName(holidays: Holiday[], query: string): Holiday[] {
  const term = query.trim().toLowerCase();
  if (term === "") return holidays;
  return holidays.filter((holiday) => holiday.name.toLowerCase().includes(term));
}

/** true kalau cuti bersama ini memotong saldo tahunan */
export function deductsBalance(holiday: Holiday): boolean {
  return holiday.kind === "collective_leave" && holiday.deductsAnnual;
}

/** Ringkasan satu tahun untuk dialog aktivasi kebijakan (A-07) */
export function summarizeHolidays(holidays: Holiday[], year: number): HolidaySummary {
  const inYear = holidaysInYear(holidays, year);
  return { year, dates: inYear.length, deductingDates: inYear.filter(deductsBalance).length };
}

/** Sabtu atau Minggu: libur di hari ini tidak mengurangi hari kerja */
export function isWeekend(date: Date): boolean {
  return date.getDay() === 0 || date.getDay() === 6;
}

const WEEKDAY = new Intl.DateTimeFormat("en-GB", { weekday: "short" });

/** "Thu" */
export function weekdayLabel(date: Date): string {
  return WEEKDAY.format(date);
}

/** true kalau tanggal ini sudah ada di daftar (satu tanggal hanya boleh satu entri) */
export function hasHolidayOn(holidays: Holiday[], date: Date): boolean {
  const key = toDateKey(date);
  return holidays.some((holiday) => toDateKey(holiday.date) === key);
}

/** Akhir toast saat saldo berubah: "42 balances updated (−1 day)." */
export function balancesUpdatedLabel(employeeCount: number, days: number): string {
  return `${employeeCount} balances updated (${formatSignedDays(days)}).`;
}
