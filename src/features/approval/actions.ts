"use server";

import { revalidatePath } from "next/cache";
import { getSessionRole } from "@/features/auth";
import { recordAdminDecision } from "@/features/leave-request";
import { createNotification } from "@/features/notification";
import { DEFAULT_ERROR_MESSAGE } from "@/lib/toast";
import { decisionNotification } from "./decision-notification";
import { getApprovalQueue } from "./queries";
import { decisionSchema } from "./schema";

type DecisionResult = { ok: boolean; message?: string };

const ADMIN_ONLY = "Only HR admins can approve or reject requests.";
const ALREADY_DECIDED = "This request has already been decided. Refresh to see the latest queue.";

/**
 * Setujui atau tolak pengajuan / permintaan pembatalan (A-04). Status di sisi karyawan
 * ikut berubah (riwayat, detail, beranda). Pengajuan contoh yang tidak tersambung ke
 * karyawan cukup hilang dari antrian di browser.
 */
export async function decideRequestAction(input: unknown): Promise<DecisionResult> {
  // Cek role di server: karyawan yang memanggil action ini langsung tetap ditolak
  if ((await getSessionRole()) !== "admin") return { ok: false, message: ADMIN_ONLY };
  const parsed = decisionSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? DEFAULT_ERROR_MESSAGE };
  }
  const { requestId, decision, note } = parsed.data;
  const { requests } = await getApprovalQueue();
  const request = requests.find((r) => r.id === requestId);
  if (!request) return { ok: false, message: ALREADY_DECIDED };
  if (!request.employeeRequestId) return { ok: true };

  const saved = await recordAdminDecision(request.employeeRequestId, decision, note);
  if (!saved) return { ok: false, message: ALREADY_DECIDED };
  // Setiap keputusan admin memicu notifikasi ke karyawan (PRD: titik sambung Orang 3 → Orang 1)
  await createNotification("employee", {
    ...decisionNotification(request, decision, note),
    href: `/riwayat/${request.employeeRequestId}`,
  });
  revalidatePath("/", "layout");
  return { ok: true };
}
