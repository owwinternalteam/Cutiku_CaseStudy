/** Jatah WFH per karyawan (A-11) */
export type WfhAllowance =
  { kind: "unlimited" } | { kind: "per_month"; days: number } | { kind: "none" };

/** Saldo cuti tahunan berjalan. Semua dalam hari */
export type EmployeeBalance = {
  available: number;
  /** Ditahan oleh pengajuan yang belum diputuskan */
  held: number;
  used: number;
  /** Dipotong cuti bersama */
  collective: number;
};

/** Satu karyawan di data admin (A-10) */
export type Employee = {
  id: string;
  name: string;
  email: string;
  team: string;
  joinDate: Date;
  /** false = dinonaktifkan, tidak bisa login */
  active: boolean;
  /** Saldo awal saat pindah dari catatan lama. null = dihitung otomatis (prorata) */
  openingBalance: number | null;
  balance: EmployeeBalance;
  wfh: WfhAllowance;
  pendingRequests: number;
  /** Cuti disetujui yang belum lewat, misalnya "23–24 Dec". Dipakai dialog nonaktifkan */
  upcomingLeave: string | null;
};

export type EmployeeStatus = "active" | "waiting" | "inactive";

export type ActivityKind = "balance" | "request" | "wfh" | "allowance" | "profile";

/** Satu baris riwayat aktivitas karyawan (A-13) */
export type ActivityEntry = {
  id: string;
  employeeId: string;
  kind: ActivityKind;
  message: string;
  at: Date;
  /** Alasan atau keterangan, tampil setelah waktu: 3 Dec 2026, 11:40 · "Overtime" */
  note?: string;
};

/** Aturan dari kebijakan (A-07) yang dipakai di data karyawan */
export type EmployeeRules = {
  annualAllowanceDays: number;
  waitingPeriodMonths: number;
  allowWfhDuringWaiting: boolean;
};

/** Data halaman karyawan */
export type EmployeeDirectory = {
  employees: Employee[];
  teams: string[];
  activity: ActivityEntry[];
  rules: EmployeeRules;
  /** Nama admin yang tercatat di riwayat aktivitas */
  adminName: string;
};
