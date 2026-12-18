import type { RequestStatus } from "@/domain/request-status";
import { REQUEST_TYPE_LABEL, type LeaveRequestSummary } from "@/features/leave-request";
import { formatDayRange } from "@/lib/format";
import type { ApprovalRequest } from "./types";

type HistoryEntry = ApprovalRequest["history"][number];

/** Jumlah baris "recent history" di kartu approval (Figma 09) */
const MAX_ENTRIES = 3;

/** Status di kartu. Dibatalkan tidak ditampilkan; minta batal masih berlaku sebagai disetujui */
const CARD_STATUS: Partial<Record<RequestStatus, HistoryEntry["status"]>> = {
  pending: "pending",
  approved: "approved",
  ongoing: "approved",
  cancellation_pending: "approved",
  completed: "completed",
  rejected: "rejected",
};

/**
 * Riwayat singkat di kartu approval (A-03): pengajuan lain yang masih menunggu lebih dulu,
 * lalu keputusan tahun ini, terbaru dulu. Pengajuan yang sedang diputuskan tidak ikut.
 */
export function recentHistory(
  requests: LeaveRequestSummary[],
  currentId: string,
  year: number,
): HistoryEntry[] {
  return requests
    .filter((r) => r.id !== currentId && CARD_STATUS[r.status])
    .filter((r) => r.status === "pending" || r.startDate.getFullYear() === year)
    .sort(
      (a, b) =>
        Number(b.status === "pending") - Number(a.status === "pending") ||
        b.startDate.getTime() - a.startDate.getTime(),
    )
    .slice(0, MAX_ENTRIES)
    .map((r) => ({
      label: `${REQUEST_TYPE_LABEL[r.type]} · ${formatDayRange(r.startDate, r.endDate)}`,
      status: CARD_STATUS[r.status] ?? "approved",
    }));
}
