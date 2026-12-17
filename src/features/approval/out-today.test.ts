import { describe, expect, it } from "vitest";
import type { CompanyCalendar } from "@/features/company-calendar";
import { absenteesOn } from "./out-today";

const day = (n: number) => new Date(2026, 11, n);

const calendar: CompanyCalendar = {
  employees: [
    {
      id: "bagus",
      name: "Bagus Santoso",
      team: "Marketing",
      role: "Brand Manager",
      avatarSrc: "/b.png",
    },
    { id: "andi", name: "Andi Wijaya", team: "Marketing", role: "Designer" },
    { id: "hendra", name: "Hendra Gunawan", team: "Engineering", role: "Engineer" },
    { id: "gita", name: "Gita Permata", team: "Marketing", role: "Coordinator" },
  ],
  absences: [
    {
      id: "a",
      employeeId: "bagus",
      type: "annual",
      start: day(1),
      end: day(4),
      workdays: 4,
      reason: "",
      balanceAfter: 6,
    },
    {
      id: "b",
      employeeId: "andi",
      type: "late",
      start: day(3),
      end: day(3),
      workdays: 0.5,
      reason: "",
      balanceAfter: 6,
      time: "10:00",
    },
    {
      id: "c",
      employeeId: "hendra",
      type: "early",
      start: day(3),
      end: day(3),
      workdays: 0.5,
      reason: "",
      balanceAfter: 6,
      time: "15:00",
      pending: true,
    },
    {
      id: "d",
      employeeId: "gita",
      type: "special",
      start: day(3),
      end: day(3),
      workdays: 1,
      reason: "",
      balanceAfter: 6,
    },
    {
      id: "e",
      employeeId: "andi",
      type: "wfh",
      start: day(8),
      end: day(8),
      workdays: 1,
      reason: "",
      balanceAfter: 6,
    },
  ],
  holidays: [],
  teams: [],
  approverName: "HR",
};

describe("yang tidak di kantor hari ini (A-01)", () => {
  it("diambil dari kalender perusahaan, tanpa yang masih menunggu", () => {
    expect(absenteesOn(calendar, day(3))).toEqual([
      {
        id: "a",
        name: "Bagus Santoso",
        department: "Marketing",
        kind: "annual",
        note: "until 4 Dec 2026",
        avatarSrc: "/b.png",
      },
      {
        id: "b",
        name: "Andi Wijaya",
        department: "Marketing",
        kind: "late",
        note: "Arrives 10:00",
      },
      {
        id: "d",
        name: "Gita Permata",
        department: "Marketing",
        kind: "annual",
        note: "Today",
        label: "Special leave",
      },
    ]);
  });

  it("hari terakhir cuti tertulis Today, akhir pekan kosong", () => {
    expect(absenteesOn(calendar, day(4))[0]?.note).toBe("Today");
    expect(absenteesOn(calendar, day(5))).toEqual([]);
  });
});
