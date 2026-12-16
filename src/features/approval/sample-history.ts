import { RINA, RINA_CONTEXT } from "./sample-queue";
import type { DecidedRequest, DecisionOutcome } from "./types";

const DEC = (day: number, hour = 0, minute = 0) => new Date(2026, 11, day, hour, minute);
const NOV = (day: number, hour = 0, minute = 0) => new Date(2026, 10, day, hour, minute);
const ADMIN = "HR Admin 01";

/** Karyawan tim Marketing/Engineering lain di riwayat (konteks kartu disamakan dengan Figma) */
const person = (name: string, team: string, joinDate: Date) => ({
  employee: { name, team, joinDate, teamSize: 8 },
  ...RINA_CONTEXT,
  availableBalance: 6,
});

const decided = (
  outcome: DecisionOutcome,
  at: Date,
  extra: Partial<DecidedRequest["decision"]> = {},
) => ({
  decision: { outcome, by: ADMIN, at, ...extra },
});

/** Riwayat keputusan contoh dari Figma 14–14c (DATA CONTOH) */
export const SAMPLE_HISTORY: DecidedRequest[] = [
  {
    id: "h-bs-wfh",
    kind: "request",
    type: "wfh",
    ...person("Bagus Santoso", "Marketing", new Date(2021, 5, 1)),
    start: DEC(28),
    end: DEC(28),
    days: 1,
    submittedAt: DEC(3, 8, 0),
    ...decided("approved", DEC(3, 12, 0)),
  },
  {
    id: "h-aw-late",
    kind: "request",
    type: "late",
    ...person("Andi Wijaya", "Marketing", new Date(2021, 2, 3)),
    start: DEC(3),
    end: DEC(3),
    days: 0.5,
    submittedAt: DEC(2, 18, 30),
    ...decided("approved", DEC(2, 19, 0)),
  },
  {
    id: "h-ra-wfh",
    kind: "request",
    type: "wfh",
    employee: RINA,
    ...RINA_CONTEXT,
    start: DEC(8),
    end: DEC(8),
    days: 1,
    submittedAt: DEC(1, 8, 40),
    ...decided("approved", DEC(1, 15, 20)),
  },
  {
    id: "h-dk-cancel",
    kind: "cancellation",
    type: "annual",
    ...person("Dewi Kartika", "Marketing", new Date(2022, 8, 1)),
    start: DEC(28),
    end: DEC(29),
    days: 2,
    submittedAt: NOV(30, 10, 0),
    ...decided("cancellation_approved", DEC(1, 9, 15), { originallyApprovedAt: NOV(18) }),
  },
  {
    id: "h-cl-wfh",
    kind: "request",
    type: "wfh",
    ...person("Citra Lestari", "Marketing", new Date(2023, 0, 9)),
    start: DEC(2),
    end: DEC(3),
    days: 2,
    submittedAt: NOV(29, 17, 0),
    ...decided("approved", NOV(30, 9, 0)),
  },
  {
    id: "h-lh-cancel",
    kind: "cancellation",
    type: "annual",
    ...person("Lukman Hakim", "Engineering", new Date(2020, 3, 14)),
    start: DEC(21),
    end: DEC(22),
    days: 2,
    submittedAt: NOV(27, 14, 0),
    ...decided("cancellation_rejected", NOV(28, 10, 30), {
      note: "Year-end release week. Please keep this leave as planned.",
    }),
  },
  {
    id: "h-ra-rejected",
    kind: "request",
    type: "annual",
    employee: RINA,
    ...RINA_CONTEXT,
    start: new Date(2026, 10, 2),
    end: new Date(2026, 10, 6),
    days: 5,
    submittedAt: new Date(2026, 9, 20, 13, 5),
    ...decided("rejected", new Date(2026, 9, 21, 9, 30), {
      note: "Overlaps with month-end closing. Could you request the following week?",
    }),
  },
];
