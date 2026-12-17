import { describe, expect, it } from "vitest";
import type { LeaveRequestSummary } from "@/features/leave-request";
import { recentHistory } from "./recent-history";

type Status = LeaveRequestSummary["status"];

/** Pengajuan satu hari di 2026 (bulan mulai 0) */
const req = (
  id: string,
  status: Status,
  [month, day, type = "annual"]: [number, number, LeaveRequestSummary["type"]?],
): LeaveRequestSummary => ({
  id,
  type,
  status,
  days: 1,
  startDate: new Date(2026, month, day),
  endDate: new Date(2026, month, day),
  submittedAt: new Date(2026, month, day - 3),
});

describe("riwayat singkat di kartu approval (A-03)", () => {
  it("pengajuan lain yang menunggu lebih dulu, lalu keputusan terbaru", () => {
    const requests = [
      req("now", "pending", [11, 21]),
      req("a", "completed", [4, 12]),
      req("b", "pending", [11, 28, "wfh"]),
      req("c", "rejected", [10, 25, "late"]),
      req("d", "cancelled", [10, 2]),
    ];
    expect(recentHistory(requests, "now", 2026)).toEqual([
      { label: "WFH · 28 Dec", status: "pending" },
      { label: "Late arrival · 25 Nov", status: "rejected" },
      { label: "Annual leave · 12 May", status: "completed" },
    ]);
  });

  it("maksimal tiga baris, keputusan tahun lalu tidak ikut", () => {
    const requests = [
      req("a", "approved", [0, 5]),
      req("b", "approved", [1, 5]),
      req("c", "ongoing", [2, 5]),
      req("d", "cancellation_pending", [3, 5]),
      { ...req("old", "approved", [5, 5]), startDate: new Date(2025, 5, 5) },
    ];
    const history = recentHistory(requests, "x", 2026);
    expect(history).toHaveLength(3);
    expect(history.every((entry) => entry.status === "approved")).toBe(true);
    expect(history[0]?.label).toBe("Annual leave · 5 Apr");
  });
});
