import type { RequestStatus } from "@/domain/request-status";
import type { LeaveRequestDetail, RequestType } from "@/features/leave-request";
import type { CompanyAbsence, CompanyAbsenceType } from "./types";

/** Warna kalender per jenis pengajuan. Cuti melahirkan dan cuti tanpa gaji ikut warna cuti khusus */
const CALENDAR_TYPE: Record<RequestType, CompanyAbsenceType> = {
  annual: "annual",
  sick: "sick",
  special: "special",
  maternity: "special",
  unpaid: "special",
  late: "late",
  early_leave: "early",
  wfh: "wfh",
};

/** Status yang tampil di kalender. Ditolak dan dibatalkan tidak tampil */
const VISIBLE: ReadonlySet<RequestStatus> = new Set([
  "pending",
  "approved",
  "ongoing",
  "completed",
  "cancellation_pending",
]);

/**
 * Pengajuan karyawan sebagai blok di kalender perusahaan (A-06).
 * Saldo sesudah diambil dari rincian saldo pengajuan (dihitung database, ADR 0002);
 * jenis yang tidak memotong saldo memakai saldo tersedia sekarang.
 */
export function toCompanyAbsence(
  request: LeaveRequestDetail,
  employeeId: string,
  availableBalance: number,
): CompanyAbsence | null {
  if (!VISIBLE.has(request.status)) return null;
  const total = request.balanceImpact.find((row) => row.kind === "total");
  return {
    id: request.id,
    employeeId,
    type: CALENDAR_TYPE[request.type],
    start: request.startDate,
    end: request.endDate,
    workdays: request.days,
    reason: request.reason,
    balanceAfter: total?.days ?? availableBalance,
    ...(request.status === "pending" ? { pending: true } : {}),
  };
}
