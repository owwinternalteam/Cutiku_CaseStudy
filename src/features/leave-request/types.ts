import type { RequestStatus } from "@/domain/request-status";

/** Jenis pengajuan seperti di filter Figma (05d). `late` dan `early_leave` digabung di filter. */
export type RequestType =
  "annual" | "sick" | "special" | "maternity" | "unpaid" | "late" | "early_leave" | "wfh";

/** Ringkasan satu pengajuan untuk daftar (beranda, riwayat). */
export type LeaveRequestSummary = {
  id: string;
  type: RequestType;
  days: number;
  startDate: Date;
  endDate: Date;
  submittedAt: Date;
  status: RequestStatus;
};
