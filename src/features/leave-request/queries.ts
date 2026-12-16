import type { LeaveRequestSummary } from "./types";

/**
 * Pengajuan aktif karyawan yang login (beranda K-01): menunggu, disetujui yang belum lewat,
 * sedang berjalan, atau menunggu pembatalan. Urut tanggal mulai.
 * Sementara pakai DATA CONTOH dari Figma (Rina). Nanti diganti query Supabase, bentuk datanya tetap.
 */
export async function getActiveRequests(): Promise<LeaveRequestSummary[]> {
  return [
    {
      id: "req-1",
      typeLabel: "Annual leave",
      days: 2,
      startDate: new Date(2026, 11, 17),
      endDate: new Date(2026, 11, 18),
      submittedAt: new Date(2026, 10, 30),
      status: "pending",
    },
    {
      id: "req-2",
      typeLabel: "WFH",
      days: 1,
      startDate: new Date(2026, 11, 8),
      endDate: new Date(2026, 11, 8),
      status: "approved",
    },
    {
      id: "req-3",
      typeLabel: "Annual leave",
      days: 1,
      startDate: new Date(2026, 11, 23),
      endDate: new Date(2026, 11, 24),
      status: "cancellation_pending",
    },
  ];
}
