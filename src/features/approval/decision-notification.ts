import type { AdminDecision } from "@/domain/request-status";
import { REQUEST_TYPE_LABEL } from "@/features/leave-request";
import type { NotificationKind } from "@/features/notification";
import { formatDateRange, formatDays, midSentence } from "@/lib/format";
import { balanceChange, deductsAnnual } from "./approval-queue";
import type { ApprovalRequest } from "./types";

type DecisionNotification = { kind: NotificationKind; message: string };

/**
 * Notifikasi ke karyawan setelah admin memutuskan (B-03, PRD tabel UX copy "Notifikasi"):
 * pengajuan disetujui/ditolak, pembatalan disetujui/ditolak.
 */
export function decisionNotification(
  request: ApprovalRequest,
  decision: AdminDecision,
  note: string,
): DecisionNotification {
  const what = `${REQUEST_TYPE_LABEL[request.type]} ${formatDateRange(request.start, request.end)}`;
  const deducts = deductsAnnual(request.type);
  if (request.kind === "cancellation") {
    if (decision === "reject") {
      return {
        kind: "request_rejected",
        message: `Cancellation request for ${midSentence(what)} rejected. Your leave still applies.`,
      };
    }
    const returned = deducts ? ` ${formatDays(request.days)} returned to your balance.` : "";
    return {
      kind: "request_approved",
      message: `Cancellation of ${midSentence(what)} approved.${returned}`,
    };
  }
  if (decision === "reject") {
    const reason = note ? ` Reason: ${note}` : "";
    return { kind: "request_rejected", message: `${what} rejected.${reason}` };
  }
  const balance = deducts
    ? ` Your balance is now ${formatDays(balanceChange(request).after)}.`
    : "";
  return { kind: "request_approved", message: `${what} approved.${balance}` };
}
