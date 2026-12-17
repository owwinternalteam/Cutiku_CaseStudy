import type {
  LeaveRequestSummary,
  PendingCancellation,
  SubmittedRequest,
} from "@/features/leave-request";
import type { TeamCalendar } from "@/features/team-calendar";
import { isBeforeDay } from "@/lib/calendar";
import { formatDateRange } from "@/lib/format";
import { deductsAnnual } from "./approval-queue";
import type { ApprovalRequest } from "./types";

/** Data karyawan pengaju yang belum ada di form: profil, saldo, dan riwayat singkat */
type Submitter = Pick<ApprovalRequest, "employee" | "availableBalance" | "history"> & {
  memberId: string;
};

const NO_REASON = "No reason given.";

/** Rekan tim yang off di rentang pengajuan: "Andi (16–18 Dec 2026)" */
function teammatesOff(request: LeaveRequestSummary, submitter: Submitter, team: TeamCalendar) {
  const names = new Map(team.members.map((member) => [member.id, member.name]));
  return team.absences
    .filter(
      (absence) =>
        absence.memberId !== submitter.memberId &&
        !isBeforeDay(absence.end, request.startDate) &&
        !isBeforeDay(request.endDate, absence.start),
    )
    .map((absence) => {
      const name = names.get(absence.memberId)?.split(" ")[0] ?? absence.memberId;
      return `${name} (${formatDateRange(absence.start, absence.end)})`;
    });
}

/** Isian kartu yang sama untuk pengajuan baru dan permintaan pembatalan */
function sharedFields(request: LeaveRequestSummary, submitter: Submitter, team: TeamCalendar) {
  return {
    id: request.id,
    employeeRequestId: request.id,
    type: request.type,
    employee: submitter.employee,
    start: request.startDate,
    end: request.endDate,
    days: request.days,
    teammatesOff: teammatesOff(request, submitter, team),
    history: submitter.history,
  };
}

/**
 * Pengajuan baru dari form karyawan (K-03) dalam bentuk kartu approval (A-03).
 * Saldo tersedia dikurangi hari yang ikut ditahan oleh pengajuan ini.
 */
export function toApprovalRequest(
  request: SubmittedRequest,
  submitter: Submitter,
  team: TeamCalendar,
): ApprovalRequest {
  const held = deductsAnnual(request.type) ? request.days : 0;
  return {
    ...sharedFields(request, submitter, team),
    kind: "request",
    submittedAt: request.submittedAt,
    reason: request.reason,
    availableBalance: submitter.availableBalance - held,
    ...(request.typeDetail ? { typeDetail: request.typeDetail } : {}),
    ...(request.attachmentName ? { attachmentName: request.attachmentName } : {}),
  };
}

/**
 * Permintaan pembatalan dari karyawan (K-08) dalam bentuk kartu approval (Figma 09d).
 * Hari cuti sudah terpotong, jadi saldo tersedia apa adanya; disetujui = hari kembali.
 */
export function toCancellationApproval(
  request: PendingCancellation,
  submitter: Submitter,
  team: TeamCalendar,
): ApprovalRequest {
  return {
    ...sharedFields(request, submitter, team),
    kind: "cancellation",
    submittedAt: request.cancellation.requestedAt,
    reason: request.cancellation.reason || NO_REASON,
    availableBalance: submitter.availableBalance,
  };
}
