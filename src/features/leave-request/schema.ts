import { z } from "zod";
import { isHalfDayAllowed } from "@/domain/duration-unit";
import { isBeforeDay, toDateKey } from "@/lib/calendar";

const REQUEST_TYPES = [
  "annual",
  "sick",
  "special",
  "maternity",
  "unpaid",
  "late",
  "early_leave",
  "wfh",
] as const;

const LATE_TYPES = new Set<string>(["late", "early_leave"]);

/** Teks validasi dari tabel UX copy PRD, diterjemahkan */
const REQUEST_FORM_MESSAGE = {
  endBeforeStart: "End date can't be before the start date.",
  halfDayMultiDay: "Half day is only available for 1-day requests.",
  sickNote: "Sick leave longer than 1 day requires a doctor's note.",
  maternityLetter: "Maternity leave requires a doctor's or midwife's letter.",
} as const;

/**
 * Pengajuan cuti, izin telat/pulang cepat, atau WFH (K-03). Dipakai form (sebelum kirim)
 * dan `submitLeaveRequestAction` (validasi ulang di server). Lampiran cukup nama file:
 * upload ke Storage menyusul begitu Supabase jalan.
 */
export const leaveRequestSchema = z
  .object({
    type: z.enum(REQUEST_TYPES),
    specialEventId: z.string().min(1).optional(),
    startDate: z.date(),
    endDate: z.date(),
    durationUnit: z.enum(["full_day", "half_day_morning", "half_day_afternoon"]),
    time: z.string().min(1).optional(),
    reason: z.string().trim().min(1).max(500),
    attachmentName: z.string().min(1).optional(),
  })
  .superRefine((value, ctx) => {
    for (const [path, message] of findProblems(value)) {
      ctx.addIssue({ code: "custom", path: [path], message });
    }
  });

type RequestFields = {
  type: (typeof REQUEST_TYPES)[number];
  specialEventId?: string | undefined;
  startDate: Date;
  endDate: Date;
  durationUnit: string;
  time?: string | undefined;
  attachmentName?: string | undefined;
};

/** Aturan tanggal dan satuan durasi */
function dateProblems(value: RequestFields): [string, string][] {
  const singleDay = toDateKey(value.startDate) === toDateKey(value.endDate);
  const problems: [string, string][] = [];
  if (isBeforeDay(value.endDate, value.startDate)) {
    problems.push(["endDate", REQUEST_FORM_MESSAGE.endBeforeStart]);
  }
  if (value.durationUnit !== "full_day" && !isHalfDayAllowed(singleDay ? 1 : 2)) {
    problems.push(["durationUnit", REQUEST_FORM_MESSAGE.halfDayMultiDay]);
  }
  return problems;
}

/** Isian yang wajib untuk jenis tertentu: jam izin, peristiwa cuti khusus, lampiran */
function typeProblems(value: RequestFields): [string, string][] {
  const multiDay = toDateKey(value.startDate) !== toDateKey(value.endDate);
  const rules: [boolean, string, string][] = [
    [LATE_TYPES.has(value.type) && !value.time, "time", "Required"],
    [value.type === "special" && !value.specialEventId, "specialEventId", "Required"],
    [
      value.type === "sick" && multiDay && !value.attachmentName,
      "attachmentName",
      REQUEST_FORM_MESSAGE.sickNote,
    ],
    [
      value.type === "maternity" && !value.attachmentName,
      "attachmentName",
      REQUEST_FORM_MESSAGE.maternityLetter,
    ],
  ];
  return rules.filter(([broken]) => broken).map(([, path, message]) => [path, message]);
}

function findProblems(value: RequestFields): [string, string][] {
  return [...dateProblems(value), ...typeProblems(value)];
}

export type LeaveRequestInput = z.infer<typeof leaveRequestSchema>;

/** Panjang maksimal alasan pembatalan */
const MAX_CANCELLATION_REASON = 500;

/** Isian dialog batal / minta pembatalan (K-08). Dipakai di dialog dan server action. */
export const cancellationSchema = z.object({
  requestId: z.string().min(1),
  reason: z.string().trim().max(MAX_CANCELLATION_REASON),
});
