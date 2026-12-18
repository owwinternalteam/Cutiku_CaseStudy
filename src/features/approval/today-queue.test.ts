import { describe, expect, it } from "vitest";
import { SAMPLE_QUEUE } from "./sample-queue";
import { summarizeQueue } from "./today-queue";
import type { ApprovalQueue } from "./types";

const queue: ApprovalQueue = {
  now: new Date(2026, 11, 3, 10, 0),
  overdueAfterWorkdays: 2,
  holidays: [],
  teamCapacityPercent: 30,
  requests: SAMPLE_QUEUE,
};

describe("ringkasan antrian di dashboard admin (A-01)", () => {
  it("menghitung angka dari antrian yang sama dengan halaman Approvals", () => {
    expect(summarizeQueue(queue).counts).toEqual({ queue: 4, overdue: 2, cancellation: 1 });
    expect(summarizeQueue({ ...queue, requests: [] }).counts).toEqual({
      queue: 0,
      overdue: 0,
      cancellation: 0,
    });
  });

  it("menampilkan tiga pengajuan teratas, mulai cuti terdekat dulu", () => {
    const items = summarizeQueue(queue).nextInQueue;
    expect(items.map((item) => item.id)).toEqual(["sd-sick", "hg-late", "ra-annual"]);
    expect(items[0]).toMatchObject({
      name: "Sari Dewanti",
      subtitle: "Sick leave · 30 Nov – 2 Dec 2026",
      overdueDays: 4,
    });
    expect(items[1]).toMatchObject({
      subtitle: "Late arrival · 4 Dec 2026",
      submittedLabel: "1 hour ago",
    });
  });
});
