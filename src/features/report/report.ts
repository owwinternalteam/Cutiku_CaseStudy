import { formatDateRange } from "@/lib/format";
import type { DateRange, LeaveRecord, ReportEmployee, ReportLeaveType } from "./types";

export const TYPE_LABEL: Record<ReportLeaveType, string> = {
  annual: "Annual leave",
  sick: "Sick leave",
  special: "Special leave",
  unpaid: "Unpaid leave",
  maternity: "Maternity leave",
  late: "Late arrival / early leave",
  wfh: "WFH",
};

/** Jenis yang dihitung sebagai "Leave taken" (plus telat/pulang cepat) dan dasar persentase di tabel per jenis */
const LEAVE_TYPES: ReportLeaveType[] = ["annual", "sick", "special", "unpaid"];

const MONTH_YEAR = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" });

export type PeriodPreset = { key: string; label: string; caption: string; range: DateRange };

const monthRange = (year: number, month: number): DateRange => ({
  start: new Date(year, month, 1),
  end: new Date(year, month + 1, 0),
});
const yearRange = (year: number): DateRange => ({
  start: new Date(year, 0, 1),
  end: new Date(year, 11, 31),
});

/** Pilihan cepat di pemilih periode (Figma 14c), relatif ke hari ini */
export function periodPresets(today: Date): PeriodPreset[] {
  const year = today.getFullYear();
  const thisMonth = monthRange(year, today.getMonth());
  const lastMonth = monthRange(year, today.getMonth() - 1);
  return [
    {
      key: "this_month",
      label: "This month",
      caption: MONTH_YEAR.format(thisMonth.start),
      range: thisMonth,
    },
    {
      key: "last_month",
      label: "Last month",
      caption: MONTH_YEAR.format(lastMonth.start),
      range: lastMonth,
    },
    {
      key: "this_year",
      label: "This year",
      caption: formatDateRange(yearRange(year).start, yearRange(year).end),
      range: yearRange(year),
    },
    { key: "last_year", label: "Last year", caption: String(year - 1), range: yearRange(year - 1) },
  ];
}

const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

/** Pilihan cepat yang rentangnya sama persis, atau undefined (rentang bebas) */
export function findPreset(range: DateRange, presets: PeriodPreset[]): PeriodPreset | undefined {
  return presets.find(
    (item) => sameDay(item.range.start, range.start) && sameDay(item.range.end, range.end),
  );
}

/** Teks chip periode: caption pilihan cepat kalau cocok, selain itu rentang tanggal */
export function periodLabel(range: DateRange, presets: PeriodPreset[]): string {
  return findPreset(range, presets)?.caption ?? formatDateRange(range.start, range.end);
}

export type ReportFilter = {
  range: DateRange;
  type: "all" | ReportLeaveType;
  team: string;
};

/** Pengajuan dalam periode, jenis, dan tim yang dipilih */
export function filterRecords(
  records: LeaveRecord[],
  filter: ReportFilter,
  teamOf: (employeeId: string) => string | undefined,
): LeaveRecord[] {
  const end = new Date(
    filter.range.end.getFullYear(),
    filter.range.end.getMonth(),
    filter.range.end.getDate() + 1,
  );
  return records.filter(
    (record) =>
      record.date >= filter.range.start &&
      record.date < end &&
      (filter.type === "all" || record.type === filter.type) &&
      (filter.team === "all" || teamOf(record.employeeId) === filter.team),
  );
}

const total = (records: LeaveRecord[], key: "days" | "requests", type?: ReportLeaveType) =>
  records.filter((r) => type === undefined || r.type === type).reduce((sum, r) => sum + r[key], 0);

/** Empat kartu ringkasan di atas tabel */
export function summarize(records: LeaveRecord[]) {
  return {
    // Telat/pulang cepat memotong saldo tahunan, jadi ikut dihitung (sama seperti kolom Annual)
    leaveTaken:
      LEAVE_TYPES.reduce((sum, type) => sum + total(records, "days", type), 0) +
      total(records, "days", "late"),
    lateDays: total(records, "days", "late"),
    lateRequests: total(records, "requests", "late"),
    wfhDays: total(records, "days", "wfh"),
    unpaidDays: total(records, "days", "unpaid"),
  };
}

export type EmployeeReportRow = {
  employee: ReportEmployee;
  /** Termasuk telat/pulang cepat, karena memotong saldo tahunan */
  annual: number;
  sick: number;
  special: number;
  unpaid: number;
  late: number;
  wfh: number;
};

/** Tabel per karyawan (Figma 14) */
export function byEmployee(
  employees: ReportEmployee[],
  records: LeaveRecord[],
): EmployeeReportRow[] {
  return employees.map((employee) => {
    const own = records.filter((record) => record.employeeId === employee.id);
    const days = (type: ReportLeaveType) => total(own, "days", type);
    return {
      employee,
      annual: days("annual") + days("late"),
      sick: days("sick"),
      special: days("special"),
      unpaid: days("unpaid"),
      late: days("late"),
      wfh: days("wfh"),
    };
  });
}

export type TypeReportRow = {
  type: ReportLeaveType;
  requests: number;
  days: number;
  employees: number;
  /** "79%" untuk jenis cuti, atau keterangan untuk jenis lain */
  share: string;
};

const TYPE_NOTE: Partial<Record<ReportLeaveType, string>> = {
  maternity: "separate entitlement",
  late: "counted in Annual",
  wfh: "not leave",
};

/** Tabel per jenis (Figma 14d). Hanya jenis yang punya data */
export function byType(records: LeaveRecord[]): TypeReportRow[] {
  const leaveTaken = summarize(records).leaveTaken;
  return (Object.keys(TYPE_LABEL) as ReportLeaveType[])
    .map((type) => {
      const own = records.filter((record) => record.type === type);
      const days =
        type === "annual"
          ? total(records, "days", "annual") + total(records, "days", "late")
          : total(own, "days");
      return {
        type,
        requests: total(own, "requests"),
        days,
        employees: new Set(own.map((record) => record.employeeId)).size,
        share:
          TYPE_NOTE[type] ?? (leaveTaken > 0 ? `${Math.round((days / leaveTaken) * 100)}%` : "0%"),
      };
    })
    .filter((row) => row.requests > 0);
}
