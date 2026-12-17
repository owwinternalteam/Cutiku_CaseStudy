import { addDays, countWorkdays } from "@/lib/calendar";
import type { DateRange } from "@/components/shared/range-filter-chip";
import { formatDateRange, formatDays } from "@/lib/format";
import { REQUEST_TYPE_LABEL } from "@/features/leave-request";
import type { ApprovalRequest, RequestType } from "./types";

const DAY_MS = 86_400_000;

const dateOnly = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

/** Hari kalender sejak diajukan (30 Nov 16:20 → 3 Dec = 3 hari) */
export function waitingDays(request: ApprovalRequest, now: Date): number {
  return Math.round((dateOnly(now).getTime() - dateOnly(request.submittedAt).getTime()) / DAY_MS);
}

/** Batas lama menunggu dari kebijakan admin (A-05), dalam hari kerja */
export type OverdueContext = { now: Date; overdueAfterWorkdays: number; holidays: Date[] };

/** Hari kerja yang sudah lewat sejak diajukan (Senin → Rabu = 2), tanpa akhir pekan dan hari libur */
export function waitingWorkdays(request: ApprovalRequest, now: Date, holidays: Date[]): number {
  return countWorkdays(addDays(dateOnly(request.submittedAt), 1), dateOnly(now), holidays);
}

export function isOverdue(request: ApprovalRequest, ctx: OverdueContext) {
  return waitingWorkdays(request, ctx.now, ctx.holidays) > ctx.overdueAfterWorkdays;
}

/** "1 workday", "2 workdays" */
export const workdaysLabel = (n: number) => `${n} ${n === 1 ? "workday" : "workdays"}`;

/** "1 request has been waiting more than 2 workdays." / "2 requests have been …" */
export function overdueMessage(count: number, overdueAfterWorkdays: number): string {
  const who = count === 1 ? "1 request has been" : `${count} requests have been`;
  return `${who} waiting more than ${workdaysLabel(overdueAfterWorkdays)}.`;
}

/** Teks pengingat admin (A-05, PRD "Admin: menunggu lama"), null kalau tidak ada yang lewat batas */
export function overdueReminder(requests: ApprovalRequest[], ctx: OverdueContext): string | null {
  const overdue = requests.filter((r) => isOverdue(r, ctx)).length;
  return overdue === 0 ? null : overdueMessage(overdue, ctx.overdueAfterWorkdays);
}

/** "1 hour ago", "3 days ago" */
export function submittedAgo(request: ApprovalRequest, now: Date): string {
  const days = waitingDays(request, now);
  if (days > 0) return `${days} ${days === 1 ? "day" : "days"} ago`;
  const hours = Math.floor((now.getTime() - request.submittedAt.getTime()) / 3_600_000);
  if (hours < 1) return "Just now";
  return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
}

/** "Annual leave · 17–18 Dec 2026 · 2 days" (baris kecil di kartu antrian) */
export function requestSummary(request: ApprovalRequest): string {
  return `${REQUEST_TYPE_LABEL[request.type]} · ${formatDateRange(request.start, request.end)} · ${formatDays(request.days)}`;
}

/** Jenis yang memotong saldo tahunan */
export function deductsAnnual(type: RequestType): boolean {
  return type === "annual" || isPermit(type);
}

/** Izin telat atau pulang cepat (dihitung 0,5 hari) */
export function isPermit(type: RequestType): boolean {
  return type === "late" || type === "early_leave";
}

/** Filter "Late arrival" juga memuat izin pulang cepat */
function matchesType(type: RequestType, filterType: RequestType): boolean {
  return type === filterType || (filterType === "late" && isPermit(type));
}

/**
 * Saldo sebelum dan sesudah keputusan.
 * Pengajuan: hari sudah ditahan, jadi "sebelum" = tersedia + hari, "sesudah" = tersedia.
 * Pembatalan: hari dikembalikan, jadi "sesudah" = tersedia + hari.
 */
export function balanceChange(request: ApprovalRequest) {
  return request.kind === "request"
    ? { before: request.availableBalance + request.days, after: request.availableBalance }
    : { before: request.availableBalance, after: request.availableBalance + request.days };
}

export type QueueFilter = {
  type: "all" | RequestType | "cancellation";
  team: string;
  date: "any" | "this_week" | "next_30" | "custom";
  /** Dipakai kalau `date` = "custom" */
  range: DateRange | null;
  status: "all" | "waiting" | "overdue" | "cancellation";
  sort: "nearest_start" | "longest_waiting" | "newest";
};

export const DEFAULT_QUEUE_FILTER: QueueFilter = {
  type: "all",
  team: "all",
  date: "any",
  range: null,
  status: "all",
  sort: "nearest_start",
};

/** Teks chip tanggal: "Any date", "This week", "Next 30 days", atau rentang bebas */
export const DATE_LABEL: Record<Exclude<QueueFilter["date"], "custom">, string> = {
  any: "Any date",
  this_week: "This week",
  next_30: "Next 30 days",
};

export function dateFilterLabel(filter: Pick<QueueFilter, "date" | "range">): string {
  if (filter.date === "custom" && filter.range) {
    return formatDateRange(filter.range.start, filter.range.end);
  }
  return filter.date === "custom" ? DATE_LABEL.any : DATE_LABEL[filter.date];
}

/** Akhir minggu ini (Minggu). Minggu mulai Senin, sesuai kalender */
function endOfWeek(now: Date): Date {
  return addDays(now, (7 - now.getDay()) % 7);
}

/** Rentang tanggal untuk filter tanggal, null = semua tanggal */
function dateWindow(filter: Pick<QueueFilter, "date" | "range">, now: Date): DateRange | null {
  if (filter.date === "custom") return filter.range;
  if (filter.date === "this_week") {
    return { start: addDays(now, -((now.getDay() + 6) % 7)), end: endOfWeek(now) };
  }
  if (filter.date === "next_30") return { start: dateOnly(now), end: addDays(now, 30) };
  return null;
}

/** Tanggal cuti beririsan dengan rentang (cuti yang sedang berjalan juga ikut) */
function matchesDate(request: ApprovalRequest, filter: QueueFilter, now: Date) {
  const window = dateWindow(filter, now);
  if (!window) return true;
  return dateOnly(request.start) <= window.end && dateOnly(request.end) >= dateOnly(window.start);
}

function matchesStatus(
  request: ApprovalRequest,
  status: QueueFilter["status"],
  ctx: OverdueContext,
) {
  if (status === "cancellation") return request.kind === "cancellation";
  if (status === "overdue") return isOverdue(request, ctx);
  if (status === "waiting") return !isOverdue(request, ctx);
  return true;
}

/** Cocok dengan satu filter tertentu (dipakai juga untuk angka di menu filter) */
export function matches(
  request: ApprovalRequest,
  filter: QueueFilter,
  ctx: OverdueContext,
): boolean {
  const typeOk =
    filter.type === "all" ||
    (filter.type === "cancellation"
      ? request.kind === "cancellation"
      : request.kind === "request" && matchesType(request.type, filter.type));
  return (
    typeOk &&
    (filter.team === "all" || request.employee.team === filter.team) &&
    matchesDate(request, filter, ctx.now) &&
    matchesStatus(request, filter.status, ctx)
  );
}

const SORTERS: Record<QueueFilter["sort"], (a: ApprovalRequest, b: ApprovalRequest) => number> = {
  nearest_start: (a, b) => a.start.getTime() - b.start.getTime(),
  longest_waiting: (a, b) => a.submittedAt.getTime() - b.submittedAt.getTime(),
  newest: (a, b) => b.submittedAt.getTime() - a.submittedAt.getTime(),
};

/** Antrian setelah filter dan urutan */
export function filterQueue(
  requests: ApprovalRequest[],
  filter: QueueFilter,
  ctx: OverdueContext,
): ApprovalRequest[] {
  return requests.filter((request) => matches(request, filter, ctx)).sort(SORTERS[filter.sort]);
}

/** "4 requests awaiting decision · 2 waiting more than 2 workdays" */
export function queueSummary(requests: ApprovalRequest[], ctx: OverdueContext): string {
  const overdue = requests.filter((r) => isOverdue(r, ctx)).length;
  const head = `${requests.length} ${requests.length === 1 ? "request" : "requests"} awaiting decision`;
  return overdue === 0
    ? head
    : `${head} · ${overdue} waiting more than ${workdaysLabel(ctx.overdueAfterWorkdays)}`;
}

/** Filter awal dari URL, misalnya "/admin/antrian?filter=overdue" dari panel Overview */
export function initialQueueFilter(param: string | string[] | undefined): QueueFilter {
  const status = param === "overdue" || param === "cancellation" ? param : "all";
  return { ...DEFAULT_QUEUE_FILTER, status };
}
