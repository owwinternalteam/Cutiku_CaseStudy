"use server";

import { revalidatePath } from "next/cache";
import { isBeforeDay } from "@/lib/calendar";
import { getRequestFormData } from "./form-data";
import { saveSubmittedRequest } from "./queries";
import { findSpecialEvent, type SpecialEvent } from "./request-form-state";
import { buildRequestSummary, requestedWorkdays } from "./request-summary";
import { leaveRequestSchema, type LeaveRequestInput } from "./schema";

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
const LATE_TYPES = new Set(["late", "early_leave"]);

/**
 * Kirim pengajuan baru (K-03). Validasi ulang di server: isian (schema yang sama dengan form),
 * tanggal tidak boleh lewat (kecuali sakit), saldo dan kuota WFH cukup.
 */
export async function submitLeaveRequestAction(input: unknown): Promise<SubmitResult> {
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
  revalidatePath("/", "layout");
  return { ok: true, id, message: SUBMITTED_MESSAGE };
}
