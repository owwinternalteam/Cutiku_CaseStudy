import type { TeamCalendar } from "@/features/team-calendar";

type CalendarHoliday = TeamCalendar["holidays"][number];

/** Jenis di kalender perusahaan. Admin melihat jenis lengkap, termasuk sakit */
export type CompanyAbsenceType = "annual" | "sick" | "special" | "wfh" | "late" | "early";

export type CompanyEmployee = {
  id: string;
  name: string;
  team: string;
  role: string;
  avatarSrc?: string;
};

/** Satu pengajuan disetujui atau masih menunggu (A-06) */
export type CompanyAbsence = {
  id: string;
  employeeId: string;
  type: CompanyAbsenceType;
  start: Date;
  end: Date;
  /** Belum diputuskan: digambar garis putus-putus */
  pending?: boolean;
  workdays: number;
  reason: string;
  /** Saldo tahunan setelah pengajuan ini */
  balanceAfter: number;
  /** Jam untuk telat/pulang cepat, misalnya "10:00" */
  time?: string;
};

export type CompanyCalendar = {
  employees: CompanyEmployee[];
  absences: CompanyAbsence[];
  holidays: CalendarHoliday[];
  teams: string[];
  approverName: string;
};
