import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AppRole } from "@/components/shared/app-shell";
import type * as LeaveRequest from "@/features/leave-request";

const session = vi.hoisted(() => ({ role: null as AppRole | null }));
const recordAdminDecision = vi.hoisted(() => vi.fn(async () => true));

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/features/auth", () => ({ getSessionRole: async () => session.role }));
vi.mock("@/features/leave-request", async (importOriginal) => ({
  ...(await importOriginal<typeof LeaveRequest>()),
  recordAdminDecision,
}));

const { decideRequestAction } = await import("./actions");

// "ra-annual" = pengajuan contoh Rina yang tersambung ke req-1 di sisi karyawan
const approve = { requestId: "ra-annual", decision: "approve", note: "" };

describe("keputusan admin hanya untuk role admin", () => {
  beforeEach(() => recordAdminDecision.mockClear());

  it.each([null, "employee"] as const)(
    "role %s ditolak dan tidak ada yang disimpan",
    async (role) => {
      session.role = role;
      const result = await decideRequestAction(approve);
      expect(result).toEqual({
        ok: false,
        message: "Only HR admins can approve or reject requests.",
      });
      expect(recordAdminDecision).not.toHaveBeenCalled();
    },
  );

  it("admin boleh memutuskan", async () => {
    session.role = "admin";
    expect(await decideRequestAction(approve)).toEqual({ ok: true });
    expect(recordAdminDecision).toHaveBeenCalledWith("req-1", "approve", "");
  });
});
