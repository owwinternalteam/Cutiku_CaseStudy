import type { RequestStatus } from "@/domain/request-status";
import { HISTORY_PAGE_SIZE } from "./constants";
import type { LeaveRequestSummary, RequestType } from "./types";

export const ALL = "all";

/** Pilihan filter jenis. "late" mencakup izin telat dan pulang cepat (Figma 05d). */
export const TYPE_FILTER_GROUPS: Record<string, RequestType[]> = {
  annual: ["annual"],
  sick: ["sick"],
  special: ["special"],
  maternity: ["maternity"],
  unpaid: ["unpaid"],
  late: ["late", "early_leave"],
  wfh: ["wfh"],
};

export type HistoryFilters = { status: string; type: string; year: string; page: number };

/** Baca filter dari search params URL. Nilai kosong/aneh jatuh ke bawaan. */
export function parseHistoryFilters(
  params: Record<string, string | string[] | undefined>,
  currentYear: number,
): HistoryFilters {
  const read = (key: string) => {
    const value = params[key];
    return typeof value === "string" && value !== "" ? value : undefined;
  };
  const page = Number(read("page") ?? 1);
  return {
    status: read("status") ?? ALL,
    type: read("type") ?? ALL,
    year: read("year") ?? String(currentYear),
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

function matchesType(request: LeaveRequestSummary, type: string) {
  return type === ALL || (TYPE_FILTER_GROUPS[type] ?? []).includes(request.type);
}

/** Saring jenis dan tahun (tanpa status), untuk menghitung angka di menu status. */
export function filterByTypeAndYear(
  requests: LeaveRequestSummary[],
  filters: Pick<HistoryFilters, "type" | "year">,
) {
  return requests.filter(
    (r) => matchesType(r, filters.type) && String(r.startDate.getFullYear()) === filters.year,
  );
}

export function countByStatus(requests: LeaveRequestSummary[]) {
  const counts = new Map<RequestStatus, number>();
  for (const r of requests) counts.set(r.status, (counts.get(r.status) ?? 0) + 1);
  return counts;
}

/** Saring semua filter, urut tanggal mulai terbaru, lalu potong per halaman. */
export function applyHistoryFilters(requests: LeaveRequestSummary[], filters: HistoryFilters) {
  const matched = filterByTypeAndYear(requests, filters)
    .filter((r) => filters.status === ALL || r.status === filters.status)
    .sort((a, b) => b.startDate.getTime() - a.startDate.getTime());
  const pageCount = Math.max(1, Math.ceil(matched.length / HISTORY_PAGE_SIZE));
  const page = Math.min(filters.page, pageCount);
  const start = (page - 1) * HISTORY_PAGE_SIZE;
  return {
    rows: matched.slice(start, start + HISTORY_PAGE_SIZE),
    total: matched.length,
    page,
    pageCount,
  };
}

/** Tahun yang punya pengajuan, terbaru dulu. Tahun ini selalu ada. */
export function listYears(requests: LeaveRequestSummary[], currentYear: number) {
  const years = new Set([currentYear, ...requests.map((r) => r.startDate.getFullYear())]);
  return [...years].sort((a, b) => b - a);
}
