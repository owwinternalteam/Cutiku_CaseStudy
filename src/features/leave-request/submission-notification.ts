import type { NotificationKind } from "@/features/notification";
import { formatDateRange, formatDays, formatShortDate, midSentence } from "@/lib/format";
import { REQUEST_TYPE_LABEL } from "./constants";
import type { LeaveRequestInput } from "./schema";

type SubmissionNotification = { kind: NotificationKind; message: string };

const KIND: Partial<Record<LeaveRequestInput["type"], NotificationKind>> = {
  late: "late_requested",
  early_leave: "late_requested",
  sick: "sick_requested",
};

/**
 * Notifikasi ke admin HR saat karyawan mengajukan (B-03, PRD UX copy "Admin: pengajuan baru"):
 * "Rina Anggraini requested annual leave 17–18 Dec 2026 (2 days)."
 */
export function submissionNotification(
  request: Pick<LeaveRequestInput, "type" | "startDate" | "endDate" | "attachmentName">,
  employeeName: string,
  days: number,
): SubmissionNotification {
  const singleDay = request.startDate.getTime() === request.endDate.getTime();
  const dates = singleDay
    ? `on ${formatShortDate(request.startDate)}`
    : formatDateRange(request.startDate, request.endDate);
  const attachment =
    request.type === "sick" && request.attachmentName ? " Doctor's note attached." : "";
  return {
    kind: KIND[request.type] ?? "request_submitted",
    message: `${employeeName} requested ${midSentence(REQUEST_TYPE_LABEL[request.type])} ${dates} (${formatDays(days)}).${attachment}`,
  };
}
