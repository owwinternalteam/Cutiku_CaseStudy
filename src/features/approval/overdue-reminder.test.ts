import { beforeEach, describe, expect, it, vi } from "vitest";
import { sendOverdueReminder } from "./overdue-reminder";
import { SAMPLE_QUEUE } from "./sample-queue";

const { createNotification, getApprovalQueue, getNotifications } = vi.hoisted(() => ({
  createNotification: vi.fn(),
  getApprovalQueue: vi.fn(),
  getNotifications: vi.fn(),
}));
vi.mock("@/features/notification", () => ({ createNotification, getNotifications }));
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
    createNotification.mockReset();
    getNotifications.mockResolvedValue([]);
  });

  it("mengirim pengingat ke admin", async () => {
    getApprovalQueue.mockResolvedValue(queue(2));
    await sendOverdueReminder();
    expect(createNotification).toHaveBeenCalledWith("admin", {
      kind: "approval_reminder",
      message: "2 requests have been waiting more than 2 workdays.",
      href: "/admin/antrian?filter=overdue",
    });
  });

  it("tidak mengirim lagi kalau hari ini sudah ada pengingat", async () => {
    getApprovalQueue.mockResolvedValue(queue(2));
    getNotifications.mockResolvedValue([
      { id: "new-1", kind: "approval_reminder", message: "…", createdAt: new Date(), read: true },
    ]);
    await sendOverdueReminder();
    expect(createNotification).not.toHaveBeenCalled();
  });

  it("tidak mengirim apa-apa kalau tidak ada yang lewat batas", async () => {
    getApprovalQueue.mockResolvedValue(queue(10));
    await sendOverdueReminder();
    expect(createNotification).not.toHaveBeenCalled();
  });
});
