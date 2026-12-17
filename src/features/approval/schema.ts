import { z } from "zod";

/** Keputusan admin dari dialog setujui/tolak (A-04). Dipakai dialog dan server action. */
export const decisionSchema = z
  .object({
    requestId: z.string().min(1),
    decision: z.enum(["approve", "reject"]),
    note: z.string().trim().max(500),
  })
  // Menolak wajib beralasan supaya karyawan tahu langkah berikutnya (PRD A-04)
  .refine((value) => value.decision === "approve" || value.note.length > 0, {
    path: ["note"],
    message: "Write a reason so the employee knows why it was rejected.",
  });
