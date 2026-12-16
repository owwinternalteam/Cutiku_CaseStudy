import type { RequestStatus } from "@/domain/request-status";

/** Ringkasan satu pengajuan untuk daftar (beranda, riwayat). */
export type LeaveRequestSummary = {
  id: string;
  /** Nama jenis seperti di Figma: "Annual leave", "WFH", "Sick leave" */
  typeLabel: string;
  days: number;
  startDate: Date;
  endDate: Date;
  /** Kalau ada, tampil "submitted 30 Nov" */
  submittedAt?: Date;
  status: RequestStatus;
};
