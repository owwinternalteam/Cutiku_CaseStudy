import { describe, expect, it } from "vitest";
import { decisionNotification } from "./decision-notification";
import type { ApprovalRequest } from "./types";

const annual: ApprovalRequest = {
  id: "q",
  kind: "request",
  type: "annual",
  employee: {
    name: "Rina Anggraini",
    team: "Marketing",
    joinDate: new Date(2022, 1, 1),
    teamSize: 8,
  },
  start: new Date(2027, 2, 10),
  end: new Date(2027, 2, 12),
  days: 3,
  submittedAt: new Date(2027, 2, 1),
  reason: "Family event",
  availableBalance: 7,
  teammatesOff: [],
  history: [],
};

describe("notifikasi keputusan admin ke karyawan", () => {
  it("pengajuan disetujui menyebut saldo sekarang", () => {
    expect(decisionNotification(annual, "approve", "")).toEqual({
      kind: "request_approved",
      message: "Annual leave 10–12 Mar 2027 approved. Your balance is now 7 days.",
    });
  });

  it("pengajuan ditolak menyebut alasan HR", () => {
    expect(decisionNotification(annual, "reject", "Month-end closing").message).toBe(
      "Annual leave 10–12 Mar 2027 rejected. Reason: Month-end closing",
    );
  });

  it("jenis yang tidak memotong saldo tidak menyebut saldo", () => {
    expect(decisionNotification({ ...annual, type: "wfh" }, "approve", "").message).toBe(
      "WFH 10–12 Mar 2027 approved.",
    );
  });

  it("pembatalan disetujui: hari kembali ke saldo; ditolak: cuti tetap berlaku", () => {
    const cancellation = { ...annual, kind: "cancellation" as const };
    expect(decisionNotification(cancellation, "approve", "").message).toBe(
      "Cancellation of annual leave 10–12 Mar 2027 approved. 3 days returned to your balance.",
    );
    expect(decisionNotification(cancellation, "reject", "Busy week")).toEqual({
      kind: "request_rejected",
      message:
        "Cancellation request for annual leave 10–12 Mar 2027 rejected. Your leave still applies.",
    });
  });
});
