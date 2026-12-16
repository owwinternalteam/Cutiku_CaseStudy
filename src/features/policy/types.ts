/** Status satu langkah di stepper setup awal kebijakan */
export type SetupStepStatus = "done" | "current" | "upcoming";

export type PolicySetupStep = { label: string; status: SetupStepStatus };

/** Satu baris di tabel jenis cuti (A-07) */
export type LeaveType = {
  id: string;
  name: string;
  deductsAnnual: boolean;
  /** Hari yang dipotong per pengajuan, diisi kalau bukan hitungan hari kerja (izin telat 0,5) */
  deductionDays?: number;
  /** Teks jatah/kuota, misalnya "12 days / year, granted 1 Jan" */
  allowance: string;
  active: boolean;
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

export type LeavePolicy = {
  setupSteps: PolicySetupStep[];
  leaveTypes: LeaveType[];
  globalRules: GlobalRule[];
};
