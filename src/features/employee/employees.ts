import { formatDayMonth, formatDays, formatShortDate } from "@/lib/format";
import type { Employee, EmployeeRules, EmployeeStatus, WfhAllowance } from "./types";

export const STATUS_LABEL: Record<EmployeeStatus, string> = {
  active: "Active",
  waiting: "Waiting period",
  inactive: "Inactive",
};

/** Tanggal yang sama `months` bulan kemudian: 5 Oct + 3 → 5 Jan */
function addMonthsKeepDay(date: Date, months: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + months, date.getDate());
}

/** Hari pertama karyawan boleh mengajukan cuti (setelah masa tunggu) */
function leaveUnlockDate(employee: Pick<Employee, "joinDate">, rules: EmployeeRules) {
  return addMonthsKeepDay(employee.joinDate, rules.waitingPeriodMonths);
}

export function employeeStatus(employee: Employee, today: Date, rules: EmployeeRules) {
  if (!employee.active) return "inactive";
  return today < leaveUnlockDate(employee, rules) ? "waiting" : "active";
}

/**
 * Jatah prorata di tahun `year`: 1 hari per bulan penuh setelah bergabung.
 * Gabung tanggal 1 = bulan itu ikut dihitung. Contoh: 4 Jan 2027 → 11, 5 Oct 2026 → 2.
 */
export function proratedEntitlement(joinDate: Date, year: number, annualDays: number): number {
  if (joinDate.getFullYear() < year) return annualDays;
  if (joinDate.getFullYear() > year) return 0;
  const fullMonths = 11 - joinDate.getMonth() + (joinDate.getDate() === 1 ? 1 : 0);
  return Math.round((annualDays * fullMonths) / 12);
}

/** "Unlimited", "4 / month", "No WFH" */
export function wfhLabel(wfh: WfhAllowance): string {
  if (wfh.kind === "unlimited") return "Unlimited";
  if (wfh.kind === "none") return "No WFH";
  return `${wfh.days} / month`;
}

/** Keterangan kecil di bawah sisa cuti: "2 pending" atau "locked until 5 Jan" */
export function leaveLeftNote(
  employee: Employee,
  status: EmployeeStatus,
  rules: EmployeeRules,
): string | null {
  if (status === "waiting")
    return `locked until ${formatDayMonth(leaveUnlockDate(employee, rules))}`;
  if (employee.balance.held > 0) return `${employee.balance.held} pending`;
  return null;
}

/** Penjelasan di dialog tambah karyawan (Figma 13c) */
export function joinSummary(joinDate: Date, rules: EmployeeRules): string {
  const year = joinDate.getFullYear();
  const days = proratedEntitlement(joinDate, year, rules.annualAllowanceDays);
  const unlock = formatShortDate(addMonthsKeepDay(joinDate, rules.waitingPeriodMonths));
  const wfh = rules.allowWfhDuringWaiting ? "WFH allowed right away" : "WFH allowed from then";
  return `Joining ${formatShortDate(joinDate)} → ${formatDays(days)} prorated for ${year}. Can request leave from ${unlock}; ${wfh}.`;
}

/** Karyawan lain yang sudah memakai email ini (huruf besar/kecil diabaikan) */
export function findByEmail(employees: Employee[], email: string, exceptId?: string) {
  const target = email.trim().toLowerCase();
  return employees.find((e) => e.id !== exceptId && e.email.toLowerCase() === target);
}

/** "Rina Anggraini" → "Rina" */
export function firstName(name: string): string {
  return name.split(" ")[0] ?? name;
}

/** "Rina" → "Rina's" */
export function possessive(name: string): string {
  return `${name}'s`;
}

export type EmployeeFilter = { query: string; team: string; status: "all" | EmployeeStatus };

/** Cari nama/email, lalu saring tim dan status */
export function filterEmployees(
  employees: Employee[],
  filter: EmployeeFilter,
  statusOf: (employee: Employee) => EmployeeStatus,
): Employee[] {
  const query = filter.query.trim().toLowerCase();
  return employees.filter(
    (e) =>
      (query === "" || `${e.name} ${e.email}`.toLowerCase().includes(query)) &&
      (filter.team === "all" || e.team === filter.team) &&
      (filter.status === "all" || statusOf(e) === filter.status),
  );
}

/** Isi CSV daftar karyawan (tombol "Export CSV" di Figma 13) */
export function employeesCsv(
  employees: Employee[],
  statusOf: (employee: Employee) => EmployeeStatus,
): [string[], (string | number)[][]] {
  return [
    ["Name", "Email", "Team", "Join date", "Leave left", "WFH allowance", "Status"],
    employees.map((e) => {
      const inactive = statusOf(e) === "inactive";
      return [
        e.name,
        e.email,
        e.team,
        formatShortDate(e.joinDate),
        inactive ? "" : e.balance.available,
        inactive ? "" : wfhLabel(e.wfh),
        STATUS_LABEL[statusOf(e)],
      ];
    }),
  ];
}
