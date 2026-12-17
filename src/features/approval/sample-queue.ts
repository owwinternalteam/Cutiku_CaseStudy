import type { ApprovalRequest } from "./types";

const DEC = (day: number, hour = 0, minute = 0) => new Date(2026, 11, day, hour, minute);
const NOV = (day: number, hour = 0, minute = 0) => new Date(2026, 10, day, hour, minute);

export const RINA = {
  name: "Rina Anggraini",
  team: "Marketing",
  joinDate: new Date(2022, 1, 1),
  teamSize: 8,
};
export const RINA_CONTEXT = {
  reason: "Family event out of town.",
  availableBalance: 6,
  teammatesOff: ["Andi (16–18 Dec)", "Dewi (16–17 Dec)", "Fajar"],
  history: [
    { label: "Annual leave · 12–13 May", status: "approved" as const },
    { label: "Late arrival · 25 Nov", status: "completed" as const },
  ],
};

/** Antrian approval contoh dari Figma 09 (DATA CONTOH, "sekarang" = Kamis 3 Dec 2026 10:00) */
export const SAMPLE_QUEUE: ApprovalRequest[] = [
  {
    id: "hg-late",
    kind: "request",
    type: "late",
    employee: {
      name: "Hendra Gunawan",
      team: "Engineering",
      joinDate: new Date(2023, 7, 10),
      teamSize: 12,
    },
    start: DEC(4),
    end: DEC(4),
    days: 0.5,
    submittedAt: DEC(3, 9, 0),
    reason: "Doctor's appointment in the morning.",
    availableBalance: 3.5,
    teammatesOff: [],
    history: [{ label: "Annual leave · 6–10 Jul", status: "approved" }],
  },
  {
    id: "sd-sick",
    kind: "request",
    type: "sick",
    employee: {
      name: "Sari Dewanti",
      team: "Finance",
      joinDate: new Date(2025, 0, 6),
      teamSize: 7,
    },
    start: NOV(30),
    end: DEC(2),
    days: 3,
    submittedAt: NOV(29, 8, 30),
    reason: "Fever, doctor's note attached.",
    availableBalance: 7,
    teammatesOff: ["Joko (1 Dec)"],
    history: [{ label: "Annual leave · 24 Mar", status: "approved" }],
  },
  {
    id: "ra-annual",
    employeeRequestId: "req-1",
    kind: "request",
    type: "annual",
    employee: RINA,
    start: DEC(17),
    end: DEC(18),
    days: 2,
    submittedAt: NOV(30, 16, 20),
    ...RINA_CONTEXT,
  },
  {
    id: "ra-cancel",
    employeeRequestId: "req-2",
    kind: "cancellation",
    type: "annual",
    employee: RINA,
    start: DEC(23),
    end: DEC(24),
    days: 2,
    submittedAt: DEC(2, 9, 15),
    ...RINA_CONTEXT,
  },
];
