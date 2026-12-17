import { describe, expect, it } from "vitest";
import { cancellationRequestNotification, submissionNotification } from "./admin-notification";

describe("notifikasi pengajuan baru ke admin", () => {
  it("cuti tahunan: nama, jenis, tanggal, dan jumlah hari", () => {
    const request = {
      type: "annual" as const,
      startDate: new Date(2026, 11, 17),
      endDate: new Date(2026, 11, 18),
    };
    expect(submissionNotification(request, "Rina Anggraini", 2)).toEqual({
      kind: "request_submitted",
      message: "Rina Anggraini requested annual leave 17–18 Dec 2026 (2 days).",
    });
  });

  it("izin telat satu hari memakai jenis late_requested", () => {
    const day = new Date(2026, 11, 21);
    expect(
      submissionNotification({ type: "late", startDate: day, endDate: day }, "Rina Anggraini", 0.5),
    ).toEqual({
      kind: "late_requested",
      message: "Rina Anggraini requested late arrival on 21 Dec 2026 (0.5 days).",
    });
  });

  it("cuti sakit dengan surat dokter menyebut lampiran, WFH tetap huruf besar", () => {
    const start = new Date(2026, 11, 21);
    const end = new Date(2026, 11, 22);
    expect(
      submissionNotification(
        { type: "sick", startDate: start, endDate: end, attachmentName: "note.pdf" },
        "Rina Anggraini",
        2,
      ).message,
    ).toBe("Rina Anggraini requested sick leave 21–22 Dec 2026 (2 days). Doctor's note attached.");
    expect(
      submissionNotification({ type: "wfh", startDate: start, endDate: start }, "Rina", 1).message,
    ).toBe("Rina requested WFH on 21 Dec 2026 (1 day).");
  });
});

describe("notifikasi minta pembatalan ke admin", () => {
  it("menyebut nama, jenis, dan tanggal cuti yang disetujui", () => {
    const request = {
      type: "annual" as const,
      startDate: new Date(2027, 0, 6),
      endDate: new Date(2027, 0, 8),
    };
    expect(cancellationRequestNotification(request, "Rina Anggraini")).toEqual({
      kind: "cancellation_requested",
      message: "Rina Anggraini requested to cancel approved annual leave 6–8 Jan 2027.",
    });
  });
});
