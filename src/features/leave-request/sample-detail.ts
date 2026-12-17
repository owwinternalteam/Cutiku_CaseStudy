import { formatDateRange, formatDateTime, formatDays, formatShortDate } from "@/lib/format";
import type {
  CancellationRequest,
  LeaveRequestDetail,
  LeaveRequestSummary,
  StatusStep,
} from "./types";

// DATA CONTOH untuk detail (Figma 06–06g). Dibuang begitu query Supabase jalan:
// langkah status dan dampak saldo nanti datang dari database, bukan dirakit di sini.

export const HR_ADMIN = "HR Admin 01 (ADM-001)";
const pending = { title: "Decided", detail: "Pending approval", state: "upcoming" } as const;

function cancellationDetail({ requestedAt, reason }: CancellationRequest): string {
  return reason ? `${formatDateTime(requestedAt)} · "${reason}"` : formatDateTime(requestedAt);
}

function stepsFor(r: LeaveRequestSummary, cancellation?: CancellationRequest): StatusStep[] {
  const submitted: StatusStep = {
    title: "Submitted",
    detail: `${formatDateTime(r.submittedAt)} · by you`,
    state: "done",
  };
  const decidedOn = formatShortDate(new Date(r.submittedAt.getTime() + 86_400_000));
  const approved: StatusStep = {
    title: "Approved by HR Admin 01",
    detail: decidedOn,
    state: "done",
  };
  const byStatus: Record<LeaveRequestSummary["status"], StatusStep[]> = {
    pending: [
      {
        title: "Awaiting HR decision",
        detail: r.type === "annual" ? `${formatDays(r.days)} of balance held` : "Waiting for HR",
        state: "current",
      },
      pending,
    ],
    approved: [
      approved,
      { title: "Leave starts", detail: formatShortDate(r.startDate), state: "upcoming" },
    ],
    ongoing: [
      approved,
      {
        title: `On leave · ${formatDateRange(r.startDate, r.endDate)}`,
        detail: "In progress",
        state: "current",
      },
    ],
    completed: [
      approved,
      { title: "Completed", detail: formatShortDate(r.endDate), state: "done" },
    ],
    rejected: [{ title: "Rejected by HR Admin 01", detail: decidedOn, state: "done" }],
    cancelled: [{ title: "Cancelled by you", detail: decidedOn, state: "done" }],
    cancellation_pending: [
      {
        title: "Request cancellation",
        detail: cancellation
          ? cancellationDetail(cancellation)
          : '2 Dec 2026, 11:30 · "Family event postponed"',
        state: "done",
      },
      { title: "Cancellation decision", detail: "Pending approval", state: "current" },
    ],
  };
  return [submitted, ...byStatus[r.status]];
}

function balanceFor(r: LeaveRequestSummary): LeaveRequestDetail["balanceImpact"] {
  if (r.type !== "annual") return [];
  const before = 8;
  switch (r.status) {
    case "pending":
      return [
        { label: "Balance before", days: before, kind: "balance" },
        { label: "Held", days: -r.days, kind: "held" },
        { label: "Available balance", days: before - r.days, kind: "total" },
      ];
    case "rejected":
    case "cancelled":
      return [
        { label: "Held", days: -r.days, kind: "held" },
        { label: "Returned", days: r.days, kind: "returned" },
      ];
    case "cancellation_pending":
      return [
        { label: "Deducted", days: -r.days, kind: "deducted" },
        { label: "Returned if approved", days: r.days, kind: "returned" },
      ];
    default:
      return [
        { label: "Balance before", days: before, kind: "balance" },
        { label: "Deducted", days: -r.days, kind: "deducted" },
      ];
  }
}

const NOTES: Record<string, Partial<LeaveRequestDetail>> = {
  "req-2": { durationNote: "24 Dec is collective leave" },
  "req-6": {
    hrNote: {
      author: HR_ADMIN,
      text: "Overlaps with month-end closing. Could you request the following week?",
    },
  },
};

export function buildSampleDetail(
  r: LeaveRequestSummary,
  cancellation?: CancellationRequest,
): LeaveRequestDetail {
  return {
    ...r,
    durationNote: r.days < 1 ? "half day" : "full day",
    reason: r.type === "annual" ? "Family event out of town" : "—",
    attachment: r.type === "sick" ? { name: "doctors-note.pdf", url: "#" } : null,
    hrNote: null,
    steps: stepsFor(r, cancellation),
    balanceImpact: balanceFor(r),
    ...NOTES[r.id],
  };
}
