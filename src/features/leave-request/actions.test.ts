import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AppRole } from "@/components/shared/app-shell";
import type * as Queries from "./queries";

const session = vi.hoisted(() => ({ role: null as AppRole | null }));
const saved = vi.hoisted(() => ({
  submit: vi.fn(() => "req-new-test"),
  cancel: vi.fn(async () => undefined),
}));

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/features/auth", () => ({ getSessionRole: async () => session.role }));
vi.mock("./queries", async (importOriginal) => ({
  ...(await importOriginal<typeof Queries>()),
  saveSubmittedRequest: saved.submit,
  markRequestCancelled: saved.cancel,
}));

const { cancelLeaveRequestAction, submitLeaveRequestAction } = await import("./actions");

const EMPLOYEE_ONLY = "Only employees can submit or cancel their own requests.";
// Cuti tahunan 2 hari di masa depan, saldo contoh cukup (6 hari)
const request = {
  type: "annual",
  startDate: new Date(2030, 0, 14),
  endDate: new Date(2030, 0, 15),
  durationUnit: "full_day",
  reason: "Family event",
};
// req-1 = pengajuan contoh berstatus Menunggu, boleh dibatalkan langsung
const cancellation = { requestId: "req-1", reason: "" };

describe("action karyawan hanya untuk role karyawan", () => {
  beforeEach(() => {
    saved.submit.mockClear();
    saved.cancel.mockClear();
  });

  it.each([null, "admin"] as const)("role %s ditolak tanpa menyimpan apa pun", async (role) => {
    session.role = role;
    expect(await submitLeaveRequestAction(request)).toEqual({ ok: false, message: EMPLOYEE_ONLY });
    expect(await cancelLeaveRequestAction(cancellation)).toEqual({
      ok: false,
      message: EMPLOYEE_ONLY,
    });
    expect(saved.submit).not.toHaveBeenCalled();
    expect(saved.cancel).not.toHaveBeenCalled();
  });

  it("karyawan boleh mengajukan dan membatalkan", async () => {
    session.role = "employee";
    expect((await submitLeaveRequestAction(request)).ok).toBe(true);
    expect((await cancelLeaveRequestAction(cancellation)).ok).toBe(true);
    expect(saved.submit).toHaveBeenCalledOnce();
    expect(saved.cancel).toHaveBeenCalledWith("req-1");
  });
});
