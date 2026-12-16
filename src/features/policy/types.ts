/** Status satu langkah di stepper setup awal kebijakan */
export type SetupStepStatus = "done" | "current" | "upcoming";

export type PolicySetupStep = { label: string; status: SetupStepStatus };

export type DurationUnit = "full_day" | "half_day_morning" | "half_day_afternoon";

/** Peristiwa cuti khusus dengan kuota hari sendiri (menikah, duka, dst) */
export type LeaveEvent = { id: string; name: string; days: number };

/** Satu baris di tabel jenis cuti (A-07) */
export type LeaveType = {
  id: string;
  name: string;
  deductsAnnual: boolean;
  /** Hari yang dipotong per pengajuan, diisi kalau bukan hitungan hari kerja (izin telat 0,5) */
  deductionDays?: number;
  /** Teks jatah/kuota, misalnya "12 days / year, granted 1 Jan". Diabaikan kalau ada `events` */
  allowance: string;
  active: boolean;
  /** Satuan durasi yang boleh dipilih karyawan di form */
  units: DurationUnit[];
  attachmentRequired: boolean;
  /** Diisi untuk jenis yang pakai kuota per peristiwa (cuti khusus) */
  events?: LeaveEvent[];
};

export type GlobalRuleKey =
  | "annual-allowance"
  | "unused-balance"
  | "new-employees"
  | "waiting-period"
  | "past-dates"
  | "overdue-reminder"
  | "team-capacity"
  | "half-day-units";

/** Aturan yang berlaku untuk semua jenis cuti */
export type GlobalRule = { key: GlobalRuleKey; label: string; value: string };

/** Angka dan saklar aturan umum yang bisa diubah admin (drawer 11g) */
export type GlobalSettings = {
  annualAllowanceDays: number;
  waitingPeriodMonths: number;
  prorateNewEmployees: boolean;
  allowWfhDuringWaiting: boolean;
  pastDatesSickDays: number;
  overdueReminderWorkdays: number;
  teamCapacityPercent: number;
};

/** Ringkasan hari libur tahun berjalan untuk dialog aktivasi (datanya milik A-09) */
export type HolidaySummary = { year: number; dates: number; deductingDates: number };

export type LeavePolicy = {
  setupSteps: PolicySetupStep[];
  leaveTypes: LeaveType[];
  /** Jenis cuti dari template aturan umum Indonesia, dipakai tombol "Reset to template" */
  templateLeaveTypes: LeaveType[];
  globalSettings: GlobalSettings;
  /** null = kebijakan belum pernah diaktifkan (masih setup awal) */
  activatedAt: Date | null;
  employeeCount: number;
  holidaySummary: HolidaySummary;
};

export type PreviewStatus = "active" | "prorated" | "waiting";

/** Satu baris contoh saldo di preview (frame Figma 11c) */
export type BalancePreviewRow = {
  id: string;
  name: string;
  team: string;
  joinDate: Date;
  status: PreviewStatus;
  /** Keterangan di bawah status, misalnya "Eligible 5 Jan 2027" */
  statusNote?: string;
  allowanceDays: number;
  /** Negatif kalau cuti bersama memotong saldo */
  collectiveDays: number;
  usedDays: number;
  /** Hari ditahan, sudah dikurangkan dari tersedia */
  pendingDays: number;
  availableDays: number;
};

/** Isi halaman preview saldo sebelum kebijakan diaktifkan */
export type BalancePreview = {
  setupSteps: PolicySetupStep[];
  employeeCount: number;
  proratedCount: number;
  waitingCount: number;
  waitingPeriodMonths: number;
  negativeCount: number;
  /** Kasus yang perlu dicek admin. null kalau tidak ada */
  attention: { employeeName: string; message: string } | null;
  rows: BalancePreviewRow[];
  activeTypeCount: number;
  holidaySummary: HolidaySummary;
};
