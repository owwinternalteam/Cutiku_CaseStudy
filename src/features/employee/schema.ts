import { z } from "zod";

const WFH_KINDS = ["unlimited", "per_month", "none"] as const;

const profileFields = {
  name: z.string().trim().min(1, "Enter the full name."),
  email: z.email("Enter a valid email, e.g. name@company.com.").trim(),
  team: z.string().min(1, "Choose a team."),
  joinDate: z.date({ error: "Choose the join date." }),
};

/** Tab Profile di drawer karyawan (13f) */
export const profileFormSchema = z.object(profileFields);
export type ProfileFormValues = z.infer<typeof profileFormSchema>;

/** Dialog tambah karyawan (13c) */
export const employeeFormSchema = z.object({
  ...profileFields,
  /** Kosong = prorata otomatis */
  openingBalance: z
    .number({ error: "Enter a number." })
    .min(0, "Cannot be negative.")
    .max(365, "Maximum 365 days.")
    .optional(),
  wfhKind: z.enum(WFH_KINDS),
  wfhDays: z
    .number({ error: "Enter a number." })
    .int("Use a whole number.")
    .min(1, "At least 1.")
    .max(31, "Maximum 31."),
});
export type EmployeeFormValues = z.infer<typeof employeeFormSchema>;

/** Kartu koreksi saldo (13b, 13i). Alasan wajib karena karyawan melihatnya */
export function adjustmentFormSchema(firstName: string, available: number) {
  return z
    .object({
      mode: z.enum(["add", "deduct"]),
      days: z
        .number({ error: "Enter the number of days." })
        .positive("Enter the number of days.")
        .multipleOf(0.5, "Use whole or half days."),
      reason: z
        .string()
        .trim()
        .min(1, `Write a reason. ${firstName} will see it in the notification.`),
    })
    .refine((values) => values.mode === "add" || values.days <= available, {
      path: ["days"],
      message: `${firstName} only has ${available} days available.`,
    });
}
export type AdjustmentFormValues = z.infer<ReturnType<typeof adjustmentFormSchema>>;
