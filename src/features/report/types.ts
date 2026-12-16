/** Jenis yang dihitung di rekap (A-14) */
export type ReportLeaveType =
  "annual" | "sick" | "special" | "unpaid" | "maternity" | "late" | "wfh";

/** Satu pengajuan disetujui (atau beberapa yang digabung per bulan, misalnya WFH) */
export type LeaveRecord = {
  id: string;
  employeeId: string;
  type: ReportLeaveType;
  date: Date;
  /** Hari kerja, tanpa libur dan cuti bersama */
  days: number;
  requests: number;
};

export type ReportEmployee = {
  id: string;
  name: string;
  team: string;
  /** Sisa saldo setelah pengajuan menunggu */
  balanceLeft: number;
};

export type { DateRange } from "@/components/shared/range-filter-chip";

export type ReportData = {
  employees: ReportEmployee[];
  records: LeaveRecord[];
  teams: string[];
};
