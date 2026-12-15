import type { BalanceSummary } from "./types";

/**
 * Saldo karyawan yang sedang login (K-01).
 * Sementara pakai DATA CONTOH dari Figma (Rina). Nanti diganti query Supabase, bentuk datanya tetap.
 */
export async function getBalanceSummary(): Promise<BalanceSummary> {
  return {
    year: 2026,
    annual: { entitlement: 12, available: 6, held: 2, expiresOn: new Date(2026, 11, 31) },
    wfh: { usedThisMonth: 2, monthlyQuota: 4 },
    sickDaysUsed: 1,
    otherLeaveDaysUsed: 3,
  };
}
