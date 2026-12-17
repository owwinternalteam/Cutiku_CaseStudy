import { describe, expect, it } from "vitest";
import {
  balanceChange,
  dateFilterLabel,
  DEFAULT_QUEUE_FILTER,
  filterQueue,
  isOverdue,
  matches,
  queueSummary,
  requestSummary,
  submittedAgo,
  type QueueFilter,
} from "./approval-queue";
import { SAMPLE_QUEUE } from "./sample-queue";
import type { ApprovalRequest } from "./types";

const CTX = { now: new Date(2026, 11, 3, 10, 0), overdueAfterDays: 3 };
const byId = (id: string) => SAMPLE_QUEUE.find((r) => r.id === id) as ApprovalRequest;
const ids = (filter: Partial<QueueFilter>) =>
  filterQueue(SAMPLE_QUEUE, { ...DEFAULT_QUEUE_FILTER, ...filter }, CTX).map((r) => r.id);
const count = (filter: Partial<QueueFilter>) =>
  SAMPLE_QUEUE.filter((r) => matches(r, { ...DEFAULT_QUEUE_FILTER, ...filter }, CTX)).length;

describe("antrian approval", () => {
  it("menulis lama menunggu dan ringkasan seperti Figma 09", () => {
    expect(submittedAgo(byId("hg-late"), CTX.now)).toBe("1 hour ago");
    expect(submittedAgo(byId("ra-annual"), CTX.now)).toBe("3 days ago");
    expect(isOverdue(byId("sd-sick"), CTX.now, 3)).toBe(true);
    expect(isOverdue(byId("ra-annual"), CTX.now, 3)).toBe(false);
    expect(requestSummary(byId("ra-annual"))).toBe("Annual leave · 17–18 Dec 2026 · 2 days");
    expect(queueSummary(SAMPLE_QUEUE, CTX)).toBe(
      "4 requests awaiting decision · 1 waiting more than 3 days",
    );
  });

  it("menghitung saldo sebelum/sesudah untuk pengajuan dan pembatalan", () => {
    expect(balanceChange(byId("ra-annual"))).toEqual({ before: 8, after: 6 });
    expect(balanceChange(byId("ra-cancel"))).toEqual({ before: 6, after: 8 });
  });

  it("menghitung angka di menu filter sesuai Figma 09p, 09q, 09u", () => {
    expect([count({ type: "annual" }), count({ type: "sick" }), count({ type: "late" })]).toEqual([
      1, 1, 1,
    ]);
    expect(count({ type: "cancellation" })).toBe(1);
    expect(count({ team: "Marketing" })).toBe(2);
    expect([count({ status: "waiting" }), count({ status: "overdue" })]).toEqual([3, 1]);
  });

  it("menyaring tanggal dan mengurutkan", () => {
    expect(ids({ date: "this_week" })).toEqual(["sd-sick", "hg-late"]);
    const range = { start: new Date(2026, 11, 20), end: new Date(2026, 11, 31) };
    expect(ids({ date: "custom", range })).toEqual(["ra-cancel"]);
    expect(dateFilterLabel({ date: "custom", range })).toBe("20–31 Dec 2026");
    expect(ids({})).toEqual(["sd-sick", "hg-late", "ra-annual", "ra-cancel"]);
    expect(ids({ sort: "longest_waiting" })[0]).toBe("sd-sick");
    expect(ids({ sort: "newest" })[0]).toBe("hg-late");
  });
});
