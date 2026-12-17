import { describe, expect, it } from "vitest";
import { getDecisionStatus } from "./request-status";

describe("status setelah keputusan admin", () => {
  it("pengajuan menunggu jadi disetujui atau ditolak", () => {
    expect(getDecisionStatus("pending", "approve")).toBe("approved");
    expect(getDecisionStatus("pending", "reject")).toBe("rejected");
  });

  it("permintaan pembatalan: disetujui jadi dibatalkan, ditolak tetap disetujui", () => {
    expect(getDecisionStatus("cancellation_pending", "approve")).toBe("cancelled");
    expect(getDecisionStatus("cancellation_pending", "reject")).toBe("approved");
  });

  it("status yang tidak menunggu keputusan tidak bisa diputuskan", () => {
    expect(getDecisionStatus("approved", "approve")).toBeNull();
    expect(getDecisionStatus("cancelled", "reject")).toBeNull();
  });
});
