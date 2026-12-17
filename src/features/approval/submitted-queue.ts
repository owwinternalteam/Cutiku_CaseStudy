import type { SubmittedRequest } from "@/features/leave-request";
import type { TeamCalendar } from "@/features/team-calendar";
import { isBeforeDay } from "@/lib/calendar";
import { formatDateRange } from "@/lib/format";
import { deductsAnnual } from "./approval-queue";
import type { ApprovalRequest } from "./types";

/** Data karyawan pengaju yang belum ada di form: profil, saldo, dan riwayat singkat */
type Submitter = Pick<ApprovalRequest, "employee" | "availableBalance" | "history"> & {
  memberId: string;
};

/** Rekan tim yang off di rentang pengajuan: "Andi (16–18 Dec 2026)" */
function teammatesOff(request: SubmittedRequest, submitter: Submitter, team: TeamCalendar) {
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
    id: request.id,
    employeeRequestId: request.id,
    kind: "request",
    type: request.type,
    employee: submitter.employee,
    start: request.startDate,
    end: request.endDate,
    days: request.days,
    submittedAt: request.submittedAt,
    reason: request.reason,
    availableBalance: submitter.availableBalance - held,
    teammatesOff: teammatesOff(request, submitter, team),
    history: submitter.history,
    ...(request.typeDetail ? { typeDetail: request.typeDetail } : {}),
    ...(request.attachmentName ? { attachmentName: request.attachmentName } : {}),
  };
}
