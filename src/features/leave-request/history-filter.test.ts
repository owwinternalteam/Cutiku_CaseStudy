import { describe, expect, it } from "vitest";
import {
  applyHistoryFilters,
  countByStatus,
  filterByTypeAndYear,
  listYears,
  parseHistoryFilters,
} from "./history-filter";
import type { LeaveRequestSummary } from "./types";

function request(id: number, overrides: Partial<LeaveRequestSummary> = {}): LeaveRequestSummary {
  const start = new Date(2026, 0, id);
  return {
    id: String(id),
    type: "annual",
    days: 1,
    startDate: start,
    endDate: start,
    submittedAt: start,
    status: "completed",
    ...overrides,
  };
}

const DEFAULTS = { status: "all", type: "all", year: "2026", page: 1 };

describe("parseHistoryFilters", () => {
  it("tanpa params: semua status, semua jenis, tahun ini, halaman 1", () => {
    expect(parseHistoryFilters({}, 2026)).toEqual(DEFAULTS);
  });

  it("membaca params dan menolak halaman yang tidak valid", () => {
    expect(
      parseHistoryFilters({ status: "pending", type: "wfh", year: "2025", page: "-2" }, 2026),
    ).toEqual({ status: "pending", type: "wfh", year: "2025", page: 1 });
    expect(parseHistoryFilters({ page: ["2", "3"] }, 2026).page).toBe(1);
  });
});

describe("applyHistoryFilters", () => {
  it("menyaring status, urut tanggal mulai terbaru", () => {
    const data = [request(1), request(2, { status: "pending" }), request(3, { status: "pending" })];
    const result = applyHistoryFilters(data, { ...DEFAULTS, status: "pending" });
    expect(result.rows.map((r) => r.id)).toEqual(["3", "2"]);
    expect(result.total).toBe(2);
  });

  it("filter jenis 'late' mencakup izin telat dan pulang cepat", () => {
    const data = [request(1, { type: "late" }), request(2, { type: "early_leave" }), request(3)];
    expect(applyHistoryFilters(data, { ...DEFAULTS, type: "late" }).total).toBe(2);
  });

  it("memotong 8 per halaman dan menjepit halaman yang kelewat", () => {
    const data = Array.from({ length: 14 }, (_, i) => request(i + 1));
    const second = applyHistoryFilters(data, { ...DEFAULTS, page: 9 });
    expect(second.page).toBe(2);
    expect(second.pageCount).toBe(2);
    expect(second.rows).toHaveLength(6);
  });
});

describe("hitungan dan tahun", () => {
  it("menghitung status setelah saring jenis dan tahun", () => {
    const data = [
      request(1, { status: "pending" }),
      request(2, { type: "wfh", status: "pending" }),
      request(3, { startDate: new Date(2025, 5, 1), status: "pending" }),
    ];
    const counts = countByStatus(filterByTypeAndYear(data, { type: "annual", year: "2026" }));
    expect(counts.get("pending")).toBe(1);
  });

  it("daftar tahun terbaru dulu dan selalu memuat tahun ini", () => {
    expect(listYears([request(1, { startDate: new Date(2024, 0, 1) })], 2026)).toEqual([
      2026, 2024,
    ]);
  });
});
