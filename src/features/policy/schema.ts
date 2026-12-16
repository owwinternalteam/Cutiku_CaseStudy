import { z } from "zod";

const DURATION_UNITS = ["full_day", "half_day_morning", "half_day_afternoon"] as const;

/** Isian drawer edit/tambah jenis cuti. Dipakai form sekarang dan server action nanti. */
export const leaveTypeFormSchema = z.object({
  name: z.string().trim().min(1, "Enter a name for this leave type."),
  units: z.array(z.enum(DURATION_UNITS)).min(1, "Pick at least one unit."),
  deductsAnnual: z.boolean(),
  attachmentRequired: z.boolean(),
  events: z.array(
    z.object({
      id: z.string(),
      name: z.string().trim().min(1, "Enter the event name."),
      days: z.number({ error: "Enter a number." }).int().min(1, "At least 1 day."),
    }),
  ),
});

export type LeaveTypeFormValues = z.infer<typeof leaveTypeFormSchema>;
