import { beforeEach, describe, expect, it, vi } from "vitest";
import { SAMPLE_QUEUE } from "./sample-queue";

const { createNotification, getApprovalQueue } = vi.hoisted(() => ({
  createNotification: vi.fn(),
  getApprovalQueue: vi.fn(),
}));
vi.mock("@/features/notification", () => ({ createNotification }));
vi.mock("./queries", () => ({ getApprovalQueue }));

const queue = (overdueAfterWorkdays: number) => ({
  now: new Date(2026, 11, 3, 10, 0),
  overdueAfterWorkdays,
  holidays: [],
  teamCapacityPercent: 30,
  requests: SAMPLE_QUEUE,
});

describe("pengingat pengajuan lama (A-05)", () => {
  beforeEach(() => {
    vi.resetModules();
    createNotification.mockReset();
  });

  it("mengirim satu pengingat ke admin per hari", async () => {
    getApprovalQueue.mockResolvedValue(queue(2));
    const { sendOverdueReminder } = await import("./overdue-reminder");
    await sendOverdueReminder();
    await sendOverdueReminder();
    expect(createNotification).toHaveBeenCalledTimes(1);
    expect(createNotification).toHaveBeenCalledWith("admin", {
      kind: "approval_reminder",
      message: "2 requests have been waiting more than 2 workdays.",
      href: "/admin/antrian?filter=overdue",
    });
  });

  it("tidak mengirim apa-apa kalau tidak ada yang lewat batas", async () => {
    getApprovalQueue.mockResolvedValue(queue(10));
    const { sendOverdueReminder } = await import("./overdue-reminder");
    await sendOverdueReminder();
    expect(createNotification).not.toHaveBeenCalled();
  });
});
