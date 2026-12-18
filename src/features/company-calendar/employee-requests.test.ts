import { describe, expect, it } from "vitest";
import type { LeaveRequestDetail } from "@/features/leave-request";
import { toCompanyAbsence } from "./employee-requests";

const request: LeaveRequestDetail = {
  id: "req-20",
  type: "annual",
  days: 2,
  startDate: new Date(2026, 11, 21),
  endDate: new Date(2026, 11, 22),
  submittedAt: new Date(2026, 11, 17, 9, 0),
  status: "approved",
  durationNote: "full day",
  reason: "Family event",
  attachment: null,
  hrNote: null,
  steps: [],
  balanceImpact: [
    { label: "Balance before", days: 8, kind: "balance" },
    { label: "Deducted", days: -2, kind: "deducted" },
    { label: "Available balance", days: 6, kind: "total" },
  ],
};

describe("pengajuan karyawan di kalender perusahaan (A-06)", () => {
  it("cuti yang disetujui tampil penuh dengan saldo sesudah dari database", () => {
    expect(toCompanyAbsence(request, "rina", 4)).toEqual({
      id: "req-20",
      employeeId: "rina",
      type: "annual",
      start: request.startDate,
      end: request.endDate,
      workdays: 2,
      reason: "Family event",
      balanceAfter: 6,
    });
  });

  it("pengajuan yang menunggu digambar putus-putus", () => {
    expect(toCompanyAbsence({ ...request, status: "pending" }, "rina", 4)?.pending).toBe(true);
    expect(
      toCompanyAbsence({ ...request, status: "cancellation_pending" }, "rina", 4)?.pending,
    ).toBeUndefined();
  });

  it("ditolak dan dibatalkan tidak tampil", () => {
    expect(toCompanyAbsence({ ...request, status: "rejected" }, "rina", 4)).toBeNull();
    expect(toCompanyAbsence({ ...request, status: "cancelled" }, "rina", 4)).toBeNull();
  });

  it("jenis tanpa potong saldo memakai saldo tersedia, pulang cepat jadi warna early", () => {
    const early = { ...request, type: "early_leave" as const, days: 0.5, balanceImpact: [] };
    expect(toCompanyAbsence(early, "rina", 4)).toMatchObject({ type: "early", balanceAfter: 4 });
    expect(toCompanyAbsence({ ...request, type: "maternity" }, "rina", 4)?.type).toBe("special");
  });
});
