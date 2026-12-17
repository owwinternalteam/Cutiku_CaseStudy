import type { DurationUnit } from "@/domain/duration-unit";
import { addDays, countWorkdays, isBeforeDay } from "@/lib/calendar";
import { formatDateRange, formatDays, formatShortDate, formatSignedDays } from "@/lib/format";
import { REQUEST_TYPE_LABEL } from "./constants";
import type { RequestType } from "./types";

/**
 * Isian form pengajuan yang dibaca panel ringkasan (K-04). Semua opsional karena form
 * bisa masih kosong. Nanti disamakan dengan `schema.ts` form pengajuan.
 */
export type RequestDraft = {
  type?: RequestType;
  /** Keterangan tambahan jenis, misalnya "Own marriage (3 days)" untuk cuti khusus */
  typeDetail?: string;
  startDate?: Date;
  endDate?: Date;
  durationUnit?: DurationUnit;
  /** Jam datang/pulang untuk izin telat atau pulang cepat, misalnya "10:00" */
  time?: string;
  reason?: string;
};

/** Data pendukung dari server: saldo, hari libur, dan kondisi tim */
export type SummaryContext = {
  annualAvailable: number;
  wfh: { usedThisMonth: number; monthlyQuota: number | null; monthLabel: string };
  holidays: Date[];
  /** Potongan saldo tahunan untuk telat/pulang cepat (kebijakan: 0,5 hari) */
  lateDeductionDays: number;
  /** Orang di tim yang sudah off di tanggal itu. `null` kalau tanggal belum dipilih */
  teamOff: { out: number; size: number } | null;
  /** Batas kapasitas tim dari kebijakan, misalnya 30 (%) */
  teamCapacityPercent: number;
};

export type SummaryAlert = { tone: "warning" | "danger"; title: string; message: string };
type SummaryRow = { label: string; value: string; tone?: "danger" };

export type RequestSummary = {
  hero: { label: string; value: string; from: string; to: string };
  rows: SummaryRow[];
  note: string;
  alerts: SummaryAlert[];
  /** false kalau ada masalah yang harus dibereskan dulu (alert merah) */
  canSubmit: boolean;
};

const EMPTY = "—";
const LATE_TYPES: RequestType[] = ["late", "early_leave"];

const isLateType = (type?: RequestType) => type !== undefined && LATE_TYPES.includes(type);
/** Saldo bisa minus kalau pengajuan melebihi sisa: "−2 days" (Figma 04e) */
const balanceLabel = (n: number) => (n < 0 ? formatSignedDays(n) : formatDays(n));
const workdaysLabel = (n: number) => `${n} ${n === 1 ? "workday" : "workdays"}`;

/** Jumlah hari kerja yang diajukan, setengah hari dihitung 0,5. `null` kalau tanggal belum lengkap */
export function requestedWorkdays(draft: RequestDraft, holidays: Date[]): number | null {
  if (!draft.startDate) return null;
  if (isLateType(draft.type)) return 1;
  if (!draft.endDate || isBeforeDay(draft.endDate, draft.startDate)) return null;
  const days = countWorkdays(draft.startDate, draft.endDate, holidays);
  const half = draft.durationUnit && draft.durationUnit !== "full_day";
  return half && days === 1 ? 0.5 : days;
}

/** Berapa saldo tahunan yang terpotong: cuti tahunan penuh, telat/pulang cepat 0,5, lainnya 0 */
function annualDeduction(draft: RequestDraft, days: number, context: SummaryContext): number {
  if (draft.type === "annual") return days;
  if (isLateType(draft.type)) return context.lateDeductionDays;
  return 0;
}

function dateLabel(draft: RequestDraft): string {
  if (!draft.startDate) return EMPTY;
  if (isLateType(draft.type)) return formatShortDate(draft.startDate);
  if (!draft.endDate) return `${formatShortDate(draft.startDate)} – …`;
  return formatDateRange(draft.startDate, draft.endDate);
}

function typeLabel(draft: RequestDraft): string {
  if (!draft.type) return "Select leave type";
  const label = REQUEST_TYPE_LABEL[draft.type];
  return draft.typeDetail ? `${label} · ${draft.typeDetail}` : label;
}

/** Bulan kalender untuk cuti melahirkan ("3 months"), selain itu hari kerja */
function durationLabel(draft: RequestDraft, days: number | null): string {
  if (days === null || !draft.startDate || !draft.endDate) return EMPTY;
  if (draft.type === "maternity") {
    const months = Math.round(
      (addDays(draft.endDate, 1).getTime() - draft.startDate.getTime()) / (30.44 * 864e5),
    );
    return `${months} ${months === 1 ? "month" : "months"}`;
  }
  return days === 0.5 ? "Half day" : workdaysLabel(days);
}

function noteFor(draft: RequestDraft, days: number | null, context: SummaryContext): string {
  if (!draft.type || days === null)
    return "Choose a leave type and dates to see how many days will be used.";
  if (draft.type === "late")
    return `Late arrival counts as ${context.lateDeductionDays} day of annual leave.`;
  if (draft.type === "early_leave")
    return `Early leave counts as ${context.lateDeductionDays} day of annual leave.`;
  if (draft.type === "wfh") return "WFH doesn't reduce leave balance.";
  if (draft.type === "unpaid")
    return `${workdaysLabel(days)} unpaid will be deducted from your salary. Needs approval from your manager, then HR.`;
  const counted = `${workdaysLabel(days)} (weekends and public holidays not counted).`;
  if (draft.type === "annual") return `${counted} Balance is held as soon as you submit.`;
  return `${counted} Doesn't reduce your annual leave.`;
}

/** Pilihan yang belum diisi. Telat/pulang cepat cukup satu tanggal dan jam */
function missingChoices(draft: RequestDraft): string[] {
  const late = isLateType(draft.type);
  const choices: [boolean, string][] = [
    [!draft.type, "a leave type"],
    [!draft.startDate, late ? "a date" : "start & end dates"],
    [!late && Boolean(draft.startDate) && !draft.endDate, "an end date"],
    [late && !draft.time, "a time"],
  ];
  return choices.filter(([missing]) => missing).map(([, label]) => label);
}

/** Isian wajib yang masih kosong, dalam kalimat Figma 04n */
function missingMessage(draft: RequestDraft): string | null {
  const choose = missingChoices(draft);
  const needsReason = !draft.reason?.trim();
  if (choose.length === 0) return needsReason ? "Add a short reason for HR." : null;
  const sentence = `Choose ${choose.join(", ")}`;
  return needsReason ? `${sentence}, and add a short reason for HR.` : `${sentence}.`;
}

function teamAlert(context: SummaryContext): SummaryAlert | null {
  const team = context.teamOff;
  if (!team || team.size === 0 || (team.out / team.size) * 100 < context.teamCapacityPercent) {
    return null;
  }
  return {
    tone: "warning",
    title: "Many teammates are off",
    message: `${team.out} of ${team.size} people on your team are already off on these dates. You can still submit.`,
  };
}

function wfhAlert(days: number | null, context: SummaryContext): SummaryAlert | null {
  const { usedThisMonth: used, monthlyQuota: quota } = context.wfh;
  if (quota === null || used + (days ?? 0) <= quota) return null;
  if (used >= quota) {
    return {
      tone: "danger",
      title: "WFH quota used up",
      message: `This month's WFH quota is used up (${used} of ${quota}).`,
    };
  }
  return {
    tone: "danger",
    title: "Not enough WFH quota",
    message: `You have ${formatDays(quota - used)} of WFH left this month, but asked for ${formatDays(days ?? 0)}.`,
  };
}

function balanceAlert(
  deducted: number,
  days: number,
  context: SummaryContext,
): SummaryAlert | null {
  if (deducted <= context.annualAvailable) return null;
  return {
    tone: "danger",
    title: "Insufficient annual leave balance",
    message: `You need ${days === deducted ? workdaysLabel(days) : formatDays(deducted)}, but only ${formatDays(context.annualAvailable)} are available.`,
  };
}

/** Ringkasan WFH: kartu atas menunjukkan sisa kuota bulan ini, bukan saldo cuti */
function wfhSummary(draft: RequestDraft, days: number | null, context: SummaryContext) {
  const { usedThisMonth: used, monthlyQuota: quota, monthLabel } = context.wfh;
  const left = quota === null ? null : quota - used;
  // Kuota tidak bisa minus: kalau kurang, panel menampilkan 0 dan peringatan merah
  const after = left === null || days === null ? null : Math.max(left - days, 0);
  return {
    hero: {
      label: "WFH quota left",
      value: left === null ? "No limit" : balanceLabel(after ?? left),
      from: left === null ? "" : `${formatDays(left)} left`,
      to: after === null ? EMPTY : `${balanceLabel(after)} left`,
    },
    rows: [
      { label: "Type", value: typeLabel(draft) },
      { label: "Date", value: dateLabel(draft) },
      { label: "Duration", value: durationLabel(draft, days) },
      {
        label: `${monthLabel} WFH quota`,
        value: quota === null ? "Unlimited" : `${used} of ${quota} used`,
      },
    ],
  };
}

function deductedRow(deducted: number | null): SummaryRow {
  if (deducted === null) return { label: "Deducted", value: EMPTY };
  if (deducted === 0) return { label: "Deducted", value: "0 days" };
  return { label: "Deducted", value: formatSignedDays(-deducted), tone: "danger" };
}

/** Telat/pulang cepat menampilkan jam, jenis lain lama hari kerja */
function durationRow(draft: RequestDraft, days: number | null): SummaryRow {
  if (!isLateType(draft.type)) return { label: "Duration", value: durationLabel(draft, days) };
  const label = draft.type === "early_leave" ? "Leave time" : "Arrival time";
  return { label, value: draft.time ?? EMPTY };
}

/** Ringkasan cuti dan izin yang memakai saldo tahunan sebagai patokan */
function leaveSummary(draft: RequestDraft, days: number | null, context: SummaryContext) {
  const deducted = days === null || !draft.type ? null : annualDeduction(draft, days, context);
  const after = deducted === null ? null : balanceLabel(context.annualAvailable - deducted);
  return {
    hero: {
      label: "Balance after this",
      value: after ?? EMPTY,
      from: formatDays(context.annualAvailable),
      to: after ?? EMPTY,
    },
    rows: [
      { label: "Type", value: typeLabel(draft) },
      { label: "Date", value: dateLabel(draft) },
      durationRow(draft, days),
      { label: "Current balance", value: formatDays(context.annualAvailable) },
      deductedRow(deducted),
    ],
    deducted,
  };
}

type SummaryOptions = {
  /** Tampilkan peringatan isian kosong (setelah karyawan menekan Submit, Figma 04n) */
  showMissing?: boolean;
};

/**
 * Isi panel ringkasan pengajuan (K-04, Figma 04–04n): saldo sesudah pengajuan, baris
 * rincian, catatan, dan peringatan. Angka saldo dari server; panel hanya menghitung dampaknya.
 */
export function buildRequestSummary(
  draft: RequestDraft,
  context: SummaryContext,
  options: SummaryOptions = {},
): RequestSummary {
  const days = requestedWorkdays(draft, context.holidays);
  const isWfh = draft.type === "wfh";
  const leave = isWfh ? null : leaveSummary(draft, days, context);
  const base = leave ?? wfhSummary(draft, days, context);
  const deducted = leave?.deducted ?? null;
  const missing = options.showMissing ? missingMessage(draft) : null;
  const alerts = [
    missing && { tone: "danger" as const, title: "Complete the required fields", message: missing },
    isWfh ? wfhAlert(days, context) : null,
    deducted !== null && days !== null ? balanceAlert(deducted, days, context) : null,
    days !== null ? teamAlert(context) : null,
  ].filter((alert): alert is SummaryAlert => Boolean(alert));
  return {
    hero: base.hero,
    rows: base.rows,
    note: noteFor(draft, days, context),
    alerts,
    canSubmit: !alerts.some((alert) => alert.tone === "danger"),
  };
}
