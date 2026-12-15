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
