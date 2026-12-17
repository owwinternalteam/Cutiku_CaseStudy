"use server";

import { revalidatePath } from "next/cache";
import { getCancellationOption } from "@/domain/cancellation";
import { formatDays } from "@/lib/format";
import { DEFAULT_ERROR_MESSAGE } from "@/lib/toast";
import { getRequestDetail, markRequestCancelled, saveCancellationRequest } from "./queries";
import { cancellationSchema } from "./schema";

export type CancellationResult = { ok: boolean; message: string };

const STARTED_MESSAGE = "Your leave has started, so it can't be cancelled here. Contact HR.";
const CLOSED_MESSAGE = "This request can no longer be cancelled.";

/**
 * Batalkan pengajuan (K-08). Aturan dicek ulang di server dengan tanggal server,
 * jadi tombol yang dimanipulasi di browser tetap tidak bisa membatalkan cuti yang sudah mulai.
 */
export async function cancelLeaveRequestAction(input: unknown): Promise<CancellationResult> {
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
