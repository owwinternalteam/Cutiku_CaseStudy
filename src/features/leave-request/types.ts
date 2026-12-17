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

/** Satu langkah di kartu "Status history" (Figma 06). */
export type StatusStep = {
  title: string;
  detail: string;
  /** done = hijau, current = oranye, upcoming = abu-abu */
  state: "done" | "current" | "upcoming";
};

/** Satu baris di kartu "Balance impact". Angkanya dari database (ADR 0002), client hanya menampilkan. */
export type BalanceImpactRow = {
  label: string;
  days: number;
  kind: "balance" | "held" | "deducted" | "returned" | "total";
};

/** Detail pengajuan (K-07). */
export type LeaveRequestDetail = LeaveRequestSummary & {
  /** Keterangan durasi setelah jumlah hari, misalnya "full day" atau "24 Dec is collective leave" */
  durationNote: string;
  reason: string;
  attachment: { name: string; url: string } | null;
  hrNote: { author: string; text: string } | null;
  steps: StatusStep[];
  /** Kosong untuk jenis yang tidak memotong saldo tahunan (WFH, sakit, dst.) */
  balanceImpact: BalanceImpactRow[];
};

/** Permintaan pembatalan yang dikirim karyawan untuk cuti yang sudah disetujui (K-08). */
export type CancellationRequest = { requestedAt: Date; reason: string };

/** Pengajuan baru dari form (K-03) dengan isian yang perlu dilihat admin di kartu approval */
export type SubmittedRequest = LeaveRequestSummary & {
  reason: string;
  /** "Own marriage (3 days)" untuk cuti khusus, "Arrives 10:00" untuk izin telat */
  typeDetail: string | null;
  attachmentName: string | null;
};

/** Permintaan pembatalan yang menunggu keputusan HR, untuk antrian admin (A-02) */
export type PendingCancellation = LeaveRequestSummary & { cancellation: CancellationRequest };
