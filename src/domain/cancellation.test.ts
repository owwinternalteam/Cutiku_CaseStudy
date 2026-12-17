import { describe, expect, it } from "vitest";
import { getCancellationOption } from "./cancellation";

const today = new Date(2026, 11, 17, 9, 30);

describe("getCancellationOption", () => {
  it("pengajuan yang masih menunggu bisa langsung dibatalkan, tanggal berapa pun", () => {
    expect(getCancellationOption("pending", new Date(2026, 11, 24), today)).toBe("cancel");
    expect(getCancellationOption("pending", new Date(2026, 11, 17), today)).toBe("cancel");
  });

  it("cuti disetujui yang belum mulai harus minta pembatalan ke HR", () => {
    expect(getCancellationOption("approved", new Date(2026, 11, 18), today)).toBe(
      "request_cancellation",
    );
  });

  it("cuti disetujui yang mulai hari ini atau sudah lewat: hubungi HR", () => {
    expect(getCancellationOption("approved", new Date(2026, 11, 17), today)).toBe("contact_hr");
    expect(getCancellationOption("approved", new Date(2026, 11, 8), today)).toBe("contact_hr");
    expect(getCancellationOption("ongoing", new Date(2026, 11, 16), today)).toBe("contact_hr");
  });

  it("status akhir dan yang sudah menunggu pembatalan tidak punya pilihan batal", () => {
    for (const status of ["rejected", "cancelled", "completed", "cancellation_pending"] as const) {
      expect(getCancellationOption(status, new Date(2026, 11, 24), today)).toBeNull();
    }
  });
});
