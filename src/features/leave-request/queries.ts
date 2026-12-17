import { formatShortDate } from "@/lib/format";
import { ACTIVE_STATUSES } from "./constants";
import { buildSampleDetail, HR_ADMIN } from "./sample-detail";
import type {
  CancellationRequest,
  LeaveRequestDetail,
  LeaveRequestSummary,
  PendingCancellation,
  RequestType,
  SubmittedRequest,
} from "./types";
import { getDecisionStatus, type AdminDecision, type RequestStatus } from "@/domain/request-status";

// DATA CONTOH dari Figma 05 (Rina, 14 pengajuan di 2026 + 2 di 2025), ditambah req-17:
// cuti disetujui yang belum mulai, untuk mencoba "Request cancellation" (K-08).
// Nanti diganti query Supabase (RLS: hanya milik sendiri), bentuk datanya tetap.
type Row = [
  string,
  RequestType,
  number,
  [number, number, number],
  [number, number, number],
  [number, number, number],
  RequestStatus,
];
const d = ([y, m, day]: [number, number, number]) => new Date(y, m - 1, day);
const SAMPLE: Row[] = [
  ["req-17", "annual", 3, [2027, 1, 6], [2027, 1, 8], [2026, 12, 2], "approved"],
  ["req-1", "annual", 2, [2026, 12, 17], [2026, 12, 18], [2026, 11, 30], "pending"],
  ["req-2", "annual", 1, [2026, 12, 23], [2026, 12, 24], [2026, 11, 10], "cancellation_pending"],
  ["req-3", "wfh", 1, [2026, 12, 8], [2026, 12, 8], [2026, 12, 1], "approved"],
  ["req-4", "late", 0.5, [2026, 11, 25], [2026, 11, 25], [2026, 11, 25], "completed"],
  ["req-5", "sick", 2, [2026, 11, 12], [2026, 11, 13], [2026, 11, 12], "completed"],
  ["req-6", "annual", 5, [2026, 11, 2], [2026, 11, 6], [2026, 10, 20], "rejected"],
  ["req-7", "wfh", 1, [2026, 10, 28], [2026, 10, 28], [2026, 10, 27], "cancelled"],
  ["req-8", "special", 2, [2026, 9, 14], [2026, 9, 15], [2026, 9, 1], "completed"],
  ["req-9", "wfh", 1, [2026, 9, 3], [2026, 9, 3], [2026, 9, 2], "completed"],
  ["req-10", "annual", 5, [2026, 8, 17], [2026, 8, 21], [2026, 8, 1], "completed"],
  ["req-11", "early_leave", 0.5, [2026, 7, 30], [2026, 7, 30], [2026, 7, 29], "completed"],
  ["req-12", "sick", 1, [2026, 7, 6], [2026, 7, 6], [2026, 7, 6], "completed"],
  ["req-13", "wfh", 1, [2026, 6, 15], [2026, 6, 15], [2026, 6, 12], "rejected"],
  ["req-14", "annual", 2, [2026, 4, 2], [2026, 4, 3], [2026, 3, 20], "completed"],
  ["req-15", "annual", 3, [2025, 12, 22], [2025, 12, 24], [2025, 12, 1], "completed"],
  ["req-16", "wfh", 1, [2025, 10, 10], [2025, 10, 10], [2025, 10, 9], "completed"],
];

// Perubahan dari pembatalan (K-08), disimpan di memori server selama masih data contoh.
// Hilang saat server restart. Nanti jadi UPDATE `leave_requests` + baris riwayat status.
const STATUS_CHANGES = new Map<string, RequestStatus>();
const CANCELLATION_REQUESTS = new Map<string, CancellationRequest>();

// Pengajuan baru dari form (K-03), disimpan di memori server sampai Supabase jalan
const SUBMITTED: SubmittedRequest[] = [];

// Keputusan admin (A-04): tanggal dan catatan HR. Statusnya ikut disimpan di STATUS_CHANGES
const DECISIONS = new Map<string, { at: Date; note: string }>();

/** Simpan pengajuan baru dengan status pending. Mengembalikan id-nya */
export function saveSubmittedRequest(request: Omit<SubmittedRequest, "id" | "status">): string {
  const id = `req-new-${SUBMITTED.length + 1}`;
  SUBMITTED.unshift({ ...request, id, status: "pending" });
  return id;
}

/**
 * Permintaan pembatalan dari karyawan (K-08) yang menunggu keputusan HR, untuk antrian admin.
 * Sementara dari memori server; nanti query `leave_requests` berstatus cancellation_pending.
 */
export async function getPendingCancellations(): Promise<PendingCancellation[]> {
  const history = await getRequestHistory();
  return history.flatMap((request) => {
    const cancellation = CANCELLATION_REQUESTS.get(request.id);
    return request.status === "cancellation_pending" && cancellation
      ? [{ ...request, cancellation }]
      : [];
  });
}

/**
 * Pengajuan baru yang masih menunggu keputusan, untuk antrian admin (A-02).
 * Sementara dari memori server; nanti query `leave_requests` berstatus pending.
 */
export async function getPendingSubmissions(): Promise<SubmittedRequest[]> {
  return SUBMITTED.filter(
    (request) => (STATUS_CHANGES.get(request.id) ?? request.status) === "pending",
  );
}

/** Semua pengajuan karyawan yang login (riwayat K-06). */
export async function getRequestHistory(): Promise<LeaveRequestSummary[]> {
  const sample = SAMPLE.map(([id, type, days, start, end, submitted, status]) => ({
    id,
    type,
    days,
    startDate: d(start),
    endDate: d(end),
    submittedAt: d(submitted),
    status,
  }));
  return [...SUBMITTED, ...sample].map((request) => ({
    ...request,
    status: STATUS_CHANGES.get(request.id) ?? request.status,
  }));
}

/**
 * Pengajuan aktif (beranda K-01): menunggu, disetujui yang belum lewat,
 * sedang berjalan, atau menunggu pembatalan. Urut tanggal mulai.
 */
export async function getActiveRequests(): Promise<LeaveRequestSummary[]> {
  const history = await getRequestHistory();
  return history
    .filter((r) => ACTIVE_STATUSES.includes(r.status))
    .sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
}

/** Detail dengan keputusan admin yang tersimpan: tanggal keputusan asli dan catatan HR */
function withDecision(
  detail: LeaveRequestDetail,
  decision: { at: Date; note: string } | undefined,
): LeaveRequestDetail {
  if (!decision) return detail;
  return {
    ...detail,
    steps: detail.steps.map((step) =>
      step.state === "done" && step.title !== "Submitted"
        ? { ...step, detail: formatShortDate(decision.at) }
        : step,
    ),
    ...(decision.note ? { hrNote: { author: HR_ADMIN, text: decision.note } } : {}),
  };
}

/** Detail satu pengajuan milik karyawan yang login. `null` kalau tidak ada (atau milik orang lain). */
export async function getRequestDetail(id: string): Promise<LeaveRequestDetail | null> {
  const summary = (await getRequestHistory()).find((r) => r.id === id);
  if (!summary) return null;
  const detail = withDecision(
    buildSampleDetail(summary, CANCELLATION_REQUESTS.get(id)),
    DECISIONS.get(id),
  );
  const submitted = SUBMITTED.find((r) => r.id === id);
  if (!submitted) return detail;
  // Pengajuan dari form: alasan dan lampiran asli, bukan data contoh
  const { reason, attachmentName } = submitted;
  return {
    ...detail,
    reason,
    attachment: attachmentName ? { name: attachmentName, url: "#" } : null,
  };
}

/** Batal langsung: status jadi Dibatalkan (saldo kembali dihitung database, ADR 0002). */
export async function markRequestCancelled(id: string): Promise<void> {
  STATUS_CHANGES.set(id, "cancelled");
}

/** Kirim permintaan pembatalan ke HR: status jadi Menunggu pembatalan, cuti tetap berlaku. */
export async function saveCancellationRequest(
  id: string,
  request: CancellationRequest,
): Promise<void> {
  STATUS_CHANGES.set(id, "cancellation_pending");
  CANCELLATION_REQUESTS.set(id, request);
}

/**
 * Simpan keputusan admin atas pengajuan karyawan (A-04): status baru dan catatan HR
 * yang tampil di detail pengajuan. `false` kalau pengajuan tidak ada atau sudah diputuskan.
 */
export async function recordAdminDecision(
  id: string,
  decision: AdminDecision,
  note: string,
): Promise<boolean> {
  const request = (await getRequestHistory()).find((r) => r.id === id);
  const next = request ? getDecisionStatus(request.status, decision) : null;
  if (!next) return false;
  STATUS_CHANGES.set(id, next);
  DECISIONS.set(id, { at: new Date(), note });
  return true;
}
