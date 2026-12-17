"use server";

import { revalidatePath } from "next/cache";
import { getCancellationOption } from "@/domain/cancellation";
import { getSessionRole } from "@/features/auth";
import { createNotification } from "@/features/notification";
import { isBeforeDay } from "@/lib/calendar";
import { formatDays } from "@/lib/format";
import { DEFAULT_ERROR_MESSAGE } from "@/lib/toast";
import { cancellationRequestNotification, submissionNotification } from "./admin-notification";
import { getRequestFormData } from "./form-data";
import {
  getRequestDetail,
  markRequestCancelled,
  saveCancellationRequest,
  saveSubmittedRequest,
} from "./queries";
import { findSpecialEvent, type SpecialEvent } from "./request-form-state";
import { buildRequestSummary, requestedWorkdays } from "./request-summary";
import { cancellationSchema, leaveRequestSchema, type LeaveRequestInput } from "./schema";
import type { LeaveRequestSummary } from "./types";

/** Keterangan jenis untuk admin: peristiwa cuti khusus atau jam izin */
function typeDetail(request: LeaveRequestInput, events: SpecialEvent[]): string | null {
  const event = findSpecialEvent(events, request.specialEventId);
  if (request.type === "special" && event) return `${event.name} (${event.days} days)`;
  if (request.type === "late" && request.time) return `Arrives ${request.time}`;
  if (request.type === "early_leave" && request.time) return `Leaves ${request.time}`;
  return null;
}

type SubmitResult = { ok: true; id: string; message: string } | { ok: false; message: string };

const SUBMITTED_MESSAGE = "Request submitted. We'll let you know once HR decides.";
const INVALID_MESSAGE = "Some fields need fixing. Check the form and try again.";
const EMPLOYEE_ONLY = "Only employees can submit or cancel their own requests.";

/** Cek role di server: admin atau yang belum masuk tidak bisa memanggil action karyawan */
async function isEmployee(): Promise<boolean> {
  return (await getSessionRole()) === "employee";
}
const LATE_TYPES = new Set(["late", "early_leave"]);

/**
 * Kirim pengajuan baru (K-03). Validasi ulang di server: isian (schema yang sama dengan form),
 * tanggal tidak boleh lewat (kecuali sakit), saldo dan kuota WFH cukup.
 */
export async function submitLeaveRequestAction(input: unknown): Promise<SubmitResult> {
  if (!(await isEmployee())) return { ok: false, message: EMPLOYEE_ONLY };
  const parsed = leaveRequestSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: INVALID_MESSAGE };
  const request = parsed.data;
  const today = new Date();
  if (request.type !== "sick" && isBeforeDay(request.startDate, today)) {
    return { ok: false, message: "You can't request dates that have already passed." };
  }
  const data = await getRequestFormData(today);
  const context = { ...data.context, teamOff: null };
  const summary = buildRequestSummary(request, context);
  const blocking = summary.alerts.find((alert) => alert.tone === "danger");
  if (blocking) return { ok: false, message: blocking.message };

  const days = LATE_TYPES.has(request.type)
    ? context.lateDeductionDays
    : (requestedWorkdays(request, context.holidays) ?? 0);
  const id = saveSubmittedRequest({
    type: request.type,
    days,
    startDate: request.startDate,
    endDate: request.endDate,
    submittedAt: today,
    reason: request.reason,
    typeDetail: typeDetail(request, data.specialEvents),
    attachmentName: request.attachmentName ?? null,
  });
  // Admin HR diberi tahu ada pengajuan baru di antrian (PRD UX copy "Admin: pengajuan baru")
  await createNotification("admin", {
    ...submissionNotification(request, data.employeeName, days),
    href: "/admin/antrian",
  });
  revalidatePath("/", "layout");
  return { ok: true, id, message: SUBMITTED_MESSAGE };
}

/** Admin HR diberi tahu ada permintaan pembatalan di antrian (PRD UX copy "Admin: minta batal") */
async function notifyAdminOfCancellation(request: LeaveRequestSummary, now: Date): Promise<void> {
  const { employeeName } = await getRequestFormData(now);
  await createNotification("admin", {
    ...cancellationRequestNotification(request, employeeName),
    href: "/admin/antrian",
  });
}

export type CancellationResult = { ok: boolean; message: string };

const STARTED_MESSAGE = "Your leave has started, so it can't be cancelled here. Contact HR.";
const CLOSED_MESSAGE = "This request can no longer be cancelled.";

/**
 * Batalkan pengajuan (K-08). Aturan dicek ulang di server dengan tanggal server,
 * jadi tombol yang dimanipulasi di browser tetap tidak bisa membatalkan cuti yang sudah mulai.
 */
export async function cancelLeaveRequestAction(input: unknown): Promise<CancellationResult> {
  if (!(await isEmployee())) return { ok: false, message: EMPLOYEE_ONLY };
  const parsed = cancellationSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: DEFAULT_ERROR_MESSAGE };
  const { requestId, reason } = parsed.data;

  const request = await getRequestDetail(requestId);
  if (!request) return { ok: false, message: DEFAULT_ERROR_MESSAGE };

  const now = new Date();
  const option = getCancellationOption(request.status, request.startDate, now);
  if (option === "contact_hr") return { ok: false, message: STARTED_MESSAGE };
  if (!option) return { ok: false, message: CLOSED_MESSAGE };

  if (option === "cancel") {
    await markRequestCancelled(requestId);
  } else {
    await saveCancellationRequest(requestId, { requestedAt: now, reason });
    await notifyAdminOfCancellation(request, now);
  }
  // Status tampil di beranda, riwayat, detail, dan kalender tim
  revalidatePath("/", "layout");

  if (option === "request_cancellation") {
    return { ok: true, message: "Cancellation request sent to HR." };
  }
  return {
    ok: true,
    message:
      request.type === "annual"
        ? `Request cancelled. ${formatDays(request.days)} returned to your balance.`
        : "Request cancelled.",
  };
}
