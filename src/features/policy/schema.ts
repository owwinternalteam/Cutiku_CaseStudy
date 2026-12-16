import { z } from "zod";

const DURATION_UNITS = ["full_day", "half_day_morning", "half_day_afternoon"] as const;

const allowanceSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("none") }),
  z.object({
    kind: z.literal("days_per_year"),
    days: z.number({ error: "Enter a number." }).int().min(1, "At least 1 day."),
  }),
  z.object({ kind: z.literal("per_event") }),
]);

/** Isian drawer edit/tambah jenis cuti. Dipakai form sekarang dan server action nanti. */
export const leaveTypeFormSchema = z
  .object({
    name: z.string().trim().min(1, "Enter a name for this leave type."),
    units: z.array(z.enum(DURATION_UNITS)).min(1, "Pick at least one unit."),
    deductsAnnual: z.boolean(),
    attachmentRequired: z.boolean(),
    allowance: allowanceSchema,
    events: z.array(
      z.object({
        id: z.string(),
        name: z.string().trim().min(1, "Enter the event name."),
        days: z.number({ error: "Enter a number." }).int().min(1, "At least 1 day."),
      }),
    ),
  })
  .refine((values) => values.allowance.kind !== "per_event" || values.events.length > 0, {
    path: ["events"],
    message: "Add at least one event.",
  });

export type LeaveTypeFormValues = z.infer<typeof leaveTypeFormSchema>;
export type AllowanceValue = LeaveTypeFormValues["allowance"];

const wholeNumber = (min: number, max: number) =>
  z
    .number({ error: "Enter a number." })
    .int("Use a whole number.")
    .min(min, `Minimum ${min}.`)
    .max(max, `Maximum ${max}.`);

/** Isian drawer aturan umum (11g) */
export const globalSettingsSchema = z.object({
  annualAllowanceDays: wholeNumber(1, 365),
  waitingPeriodMonths: wholeNumber(0, 12),
  prorateNewEmployees: z.boolean(),
  allowWfhDuringWaiting: z.boolean(),
  pastDatesSickDays: wholeNumber(0, 30),
  overdueReminderWorkdays: wholeNumber(1, 30),
  teamCapacityPercent: wholeNumber(1, 100),
});

/** Isian dialog tambah tanggal libur (12b) */
export const holidayFormSchema = z.object({
  date: z.date({ error: "Choose a date." }),
  name: z.string().trim().min(1, "Enter a name for this date.").max(80, "Maximum 80 characters."),
  kind: z.enum(["public_holiday", "collective_leave"]),
  deductsAnnual: z.boolean(),
});

export type HolidayFormValues = z.infer<typeof holidayFormSchema>;
