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
