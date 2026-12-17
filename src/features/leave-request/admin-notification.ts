import type { NotificationKind } from "@/features/notification";
import { formatDateRange, formatDays, formatShortDate, midSentence } from "@/lib/format";
import { REQUEST_TYPE_LABEL } from "./constants";
import type { LeaveRequestInput } from "./schema";

/** Notifikasi ke admin HR dari aksi karyawan (B-03, PRD tabel UX copy "Notifikasi") */
type AdminNotification = { kind: NotificationKind; message: string };

type RequestDates = Pick<LeaveRequestInput, "type" | "startDate" | "endDate">;

const KIND: Partial<Record<LeaveRequestInput["type"], NotificationKind>> = {
  late: "late_requested",
  early_leave: "late_requested",
  sick: "sick_requested",
};

/** "annual leave 17–18 Dec 2026" atau "late arrival on 21 Dec 2026" */
function describe(request: RequestDates): string {
  const singleDay = request.startDate.getTime() === request.endDate.getTime();
  const dates = singleDay
    ? `on ${formatShortDate(request.startDate)}`
    : formatDateRange(request.startDate, request.endDate);
  return `${midSentence(REQUEST_TYPE_LABEL[request.type])} ${dates}`;
}

/**
 * Karyawan mengajukan (PRD "Admin: pengajuan baru"):
 * "Rina Anggraini requested annual leave 17–18 Dec 2026 (2 days)."
 */
export function submissionNotification(
  request: RequestDates & Pick<LeaveRequestInput, "attachmentName">,
  employeeName: string,
  days: number,
): AdminNotification {
  const attachment =
    request.type === "sick" && request.attachmentName ? " Doctor's note attached." : "";
  return {
    kind: KIND[request.type] ?? "request_submitted",
    message: `${employeeName} requested ${describe(request)} (${formatDays(days)}).${attachment}`,
  };
}

/**
 * Karyawan minta membatalkan cuti yang sudah disetujui (PRD "Admin: minta batal"):
 * "Rina Anggraini requested to cancel approved annual leave 6–8 Jan 2027."
 */
export function cancellationRequestNotification(
  request: RequestDates,
  employeeName: string,
): AdminNotification {
  return {
    kind: "cancellation_requested",
    message: `${employeeName} requested to cancel approved ${describe(request)}.`,
  };
}
