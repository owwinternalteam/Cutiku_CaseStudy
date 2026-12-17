import { describe, expect, it } from "vitest";
import type { SubmittedRequest } from "@/features/leave-request";
import type { TeamCalendar } from "@/features/team-calendar";
import { matches, DEFAULT_QUEUE_FILTER } from "./approval-queue";
import { toApprovalRequest, toCancellationApproval } from "./submitted-queue";

const team: TeamCalendar = {
  teamName: "Marketing",
  members: [
    { id: "rina", name: "Rina Anggraini", subtitle: "You" },
    { id: "andi", name: "Andi Wijaya", subtitle: "Marketing" },
    { id: "gita", name: "Gita Permata", subtitle: "Marketing" },
  ],
  absences: [
    {
      id: "a1",
      memberId: "andi",
      type: "leave",
      start: new Date(2026, 11, 16),
      end: new Date(2026, 11, 18),
    },
    {
      id: "a2",
      memberId: "rina",
      type: "wfh",
      start: new Date(2026, 11, 21),
      end: new Date(2026, 11, 21),
    },
    {
      id: "a3",
      memberId: "gita",
      type: "leave",
      start: new Date(2026, 11, 28),
      end: new Date(2026, 11, 28),
    },
  ],
  holidays: [],
};

const submitter = {
  memberId: "rina",
  employee: {
    name: "Rina Anggraini",
    team: "Marketing",
    joinDate: new Date(2022, 1, 1),
    teamSize: 8,
  },
  availableBalance: 6,
  history: [],
};

const base: SubmittedRequest = {
  id: "req-new-1",
  type: "annual",
  days: 2,
  startDate: new Date(2026, 11, 18),
  endDate: new Date(2026, 11, 21),
  submittedAt: new Date(2026, 11, 17, 9, 0),
  status: "pending",
  reason: "Family event",
  typeDetail: null,
  attachmentName: null,
};

describe("pengajuan baru di antrian admin", () => {
  it("saldo tersedia dikurangi hari yang ditahan, rekan off tanpa pengaju", () => {
    const request = toApprovalRequest(base, submitter, team);
    expect(request.availableBalance).toBe(4);
    expect(request.teammatesOff).toEqual(["Andi (16–18 Dec 2026)"]);
    expect(request.reason).toBe("Family event");
  });

  it("jenis yang tidak memotong saldo tidak menahan saldo, lampiran ikut", () => {
    const request = toApprovalRequest(
      { ...base, type: "sick", attachmentName: "doctors-note.pdf" },
      submitter,
      team,
    );
    expect(request.availableBalance).toBe(6);
    expect(request.attachmentName).toBe("doctors-note.pdf");
  });

  it("izin pulang cepat masuk filter Late arrival", () => {
    const request = toApprovalRequest({ ...base, type: "early_leave", days: 0.5 }, submitter, team);
    const ctx = { now: new Date(2026, 11, 17), overdueAfterWorkdays: 2, holidays: [] };
    expect(matches(request, { ...DEFAULT_QUEUE_FILTER, type: "late" }, ctx)).toBe(true);
    expect(request.availableBalance).toBe(5.5);
  });
});

describe("permintaan pembatalan di antrian admin", () => {
  it("memakai alasan dan waktu permintaan pembatalan, saldo tidak ditahan lagi", () => {
    const requestedAt = new Date(2026, 11, 17, 10, 0);
    const request = toCancellationApproval(
      {
        ...base,
        status: "cancellation_pending",
        cancellation: { requestedAt, reason: "Plans changed" },
      },
      submitter,
      team,
    );
    expect(request.kind).toBe("cancellation");
    expect(request.employeeRequestId).toBe("req-new-1");
    expect(request.reason).toBe("Plans changed");
    expect(request.submittedAt).toBe(requestedAt);
    expect(request.availableBalance).toBe(6);
  });

  it("alasan kosong diberi keterangan", () => {
    const request = toCancellationApproval(
      {
        ...base,
        status: "cancellation_pending",
        cancellation: { requestedAt: new Date(), reason: "" },
      },
      submitter,
      team,
    );
    expect(request.reason).toBe("No reason given.");
  });
});
