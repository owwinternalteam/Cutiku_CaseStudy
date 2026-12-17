import { z } from "zod";

/** Panjang maksimal alasan pembatalan */
const MAX_CANCELLATION_REASON = 500;

/** Isian dialog batal / minta pembatalan (K-08). Dipakai di dialog dan server action. */
export const cancellationSchema = z.object({
  requestId: z.string().min(1),
  reason: z.string().trim().max(MAX_CANCELLATION_REASON),
});
