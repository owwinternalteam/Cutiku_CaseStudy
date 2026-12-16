import type { BalanceBreakdown, BalanceSummary } from "./types";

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

/**
 * Rincian saldo cuti tahunan karyawan yang login (K-02).
 * Sementara DATA CONTOH dari Figma 03d. Nanti dari `balance_ledger` (ADR 0002), bentuk datanya tetap.
 */
export async function getBalanceBreakdown(): Promise<BalanceBreakdown> {
  return {
    year: 2026,
    available: 6,
    used: 4,
    held: 2,
    entries: [
      {
        id: "allowance",
        label: "Annual allowance",
        detail: "1 Jan 2026 · Granted at once to all active employees",
        days: 12,
        kind: "credit",
      },
      {
        id: "collective",
        label: "Christmas collective leave",
        detail: "24 Dec 2026 · Set by HR to deduct annual leave",
        days: -1,
        kind: "debit",
      },
      {
        id: "used",
        label: "Used (approved)",
        detail: "Annual leave 12–13 May & 23 Dec · late 25 Nov · early 20 Aug",
        days: -4,
        kind: "used",
      },
      {
        id: "adjustment",
        label: "Added or deducted by HR",
        detail: '3 Dec 2026 · By HR Admin 01 · "Overtime on product launch"',
        days: 1,
        kind: "credit",
      },
      {
        id: "held",
        label: "Held (pending)",
        detail: "30 Nov 2026 · Annual leave 17–18 Dec 2026",
        days: -2,
        kind: "held",
      },
      {
        id: "expired",
        label: "Expired balance",
        detail: "31 Dec 2026 · Remaining balance doesn't carry over",
        days: null,
        kind: "expired",
      },
    ],
  };
}
