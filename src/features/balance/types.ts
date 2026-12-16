/** Ringkasan saldo karyawan untuk beranda (K-01). Angka dihitung di database (ADR 0002). */
export type BalanceSummary = {
  year: number;
  annual: {
    entitlement: number;
    available: number;
    held: number;
    /** Sisa saldo hangus di tanggal ini */
    expiresOn: Date;
  };
  wfh: {
    usedThisMonth: number;
    /** `null` = tanpa batas */
    monthlyQuota: number | null;
  };
  sickDaysUsed: number;
  /** Cuti khusus, melahirkan, dan tanpa gaji */
  otherLeaveDaysUsed: number;
};

/** Satu baris mutasi di rincian saldo (dari `balance_ledger`, ADR 0002). */
export type BalanceEntry = {
  id: string;
  label: string;
  detail: string;
  /** `null` = belum terjadi (mis. hangus di akhir tahun) */
  days: number | null;
  kind: "credit" | "debit" | "used" | "held" | "expired";
};

/** Rincian saldo cuti tahunan (K-02). Semua angka dihitung di database. */
export type BalanceBreakdown = {
  year: number;
  available: number;
  used: number;
  held: number;
  entries: BalanceEntry[];
};
