import type { RequestStatus } from "./request-status";

/**
 * Cara karyawan membatalkan pengajuan (K-08, PRD "Pembatalan"):
 * - `cancel`: status Menunggu, langsung batal dan saldo kembali
 * - `request_cancellation`: sudah Disetujui dan belum mulai, HR yang memutuskan
 * - `contact_hr`: cuti sudah mulai, tidak bisa dibatalkan dari aplikasi
 */
export type CancellationOption = "cancel" | "request_cancellation" | "contact_hr";

function dayNumber(date: Date): number {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

/** Pilihan pembatalan untuk satu pengajuan, atau `null` kalau statusnya tidak bisa dibatalkan. */
export function getCancellationOption(
  status: RequestStatus,
  startDate: Date,
  today: Date,
): CancellationOption | null {
  if (status === "pending") return "cancel";
  if (status === "ongoing") return "contact_hr";
  if (status !== "approved") return null;
  return dayNumber(startDate) > dayNumber(today) ? "request_cancellation" : "contact_hr";
}
