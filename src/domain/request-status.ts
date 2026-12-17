/**
 * Status pengajuan (lihat CONTEXT.md bagian "Status pengajuan").
 * `ongoing` dan `completed` turunan dari `approved` + tanggal hari ini, tidak disimpan di DB.
 */
export type RequestStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "cancelled"
  | "cancellation_pending"
  | "ongoing"
  | "completed";

/** Keputusan admin HR atas pengajuan atau permintaan pembatalan */
export type AdminDecision = "approve" | "reject";

/**
 * Status baru setelah admin memutuskan (A-04). Pengajuan: Menunggu → Disetujui/Ditolak.
 * Permintaan pembatalan: disetujui → Dibatalkan, ditolak → cuti tetap Disetujui.
 * `null` kalau status sekarang tidak menunggu keputusan.
 */
export function getDecisionStatus(
  status: RequestStatus,
  decision: AdminDecision,
): RequestStatus | null {
  if (status === "pending") return decision === "approve" ? "approved" : "rejected";
  if (status === "cancellation_pending") return decision === "approve" ? "cancelled" : "approved";
  return null;
}
