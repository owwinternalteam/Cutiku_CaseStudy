import { describe, expect, it } from "vitest";
import {
  absencePillLabel,
  absencesOn,
  calendarCsv,
  calendarIcs,
  dayOutSummary,
  filterAbsences,
  startOfWeek,
  toTeamCalendar,
  typeCounts,
  weekLabel,
} from "./company-calendar";
import { SAMPLE_ABSENCES, SAMPLE_EMPLOYEES } from "./sample-calendar";
import type { CompanyCalendar } from "./types";

const calendar: CompanyCalendar = {
  employees: SAMPLE_EMPLOYEES,
  absences: SAMPLE_ABSENCES,
  holidays: [],
  teams: ["Marketing", "Engineering", "Finance", "Sales"],
  approverName: "HR Admin 01",
};
const all = { type: "all" as const, team: "all" };

describe("company calendar", () => {
  it("menyaring per tim dan jenis; telat & pulang cepat satu filter", () => {
    const eng = filterAbsences(calendar, { type: "all", team: "Engineering" });
    expect(eng.every((a) => ["joko", "lukman", "hendra"].includes(a.employeeId))).toBe(true);
    const late = filterAbsences(calendar, { type: "late", team: "all" });
    expect(new Set(late.map((a) => a.type))).toEqual(new Set(["late", "early"]));
    expect(typeCounts(calendar, "all").all).toBe(SAMPLE_ABSENCES.length);
  });

  it("ubah ke bentuk kalender tim: semua cuti jadi leave, anggota ikut filter tim", () => {
    const team = toTeamCalendar(calendar, { type: "all", team: "Finance" });
    expect(team.members.map((m) => m.id)).toEqual(["eka", "sari"]);
    expect(team.absences.find((a) => a.memberId === "eka")?.type).toBe("leave");
  });

  it("hari kerja saja: Sabtu kosong walau cuti melewatinya", () => {
    const absences = filterAbsences(calendar, all);
    expect(absencesOn(absences, new Date(2026, 11, 5))).toEqual([]);
    const thursday = absencesOn(absences, new Date(2026, 11, 3));
    expect(dayOutSummary(thursday)).toBe("6 people out · 3 leave · 2 WFH · 1 late arrival");
  });

  it("hari pertama cuti tetap terhitung walau tanggalnya membawa jam (zona waktu server beda)", () => {
    const shifted = SAMPLE_ABSENCES.map((a) => ({
      ...a,
      start: new Date(a.start.getTime() + 7 * 3_600_000),
      end: new Date(a.end.getTime() + 7 * 3_600_000),
    }));
    const tuesday = new Date(2026, 11, 15);
    const wednesday = new Date(2026, 11, 16);
    expect(absencesOn(shifted, wednesday).map((a) => a.employeeId)).toEqual([
      "andi",
      "dewi",
      "fajar",
    ]);
    expect(absencesOn(shifted, tuesday).map((a) => a.employeeId)).toEqual(["citra"]);
  });

  it("minggu mulai Senin", () => {
    const start = startOfWeek(new Date(2026, 11, 3));
    expect(start).toEqual(new Date(2026, 10, 30));
    expect(weekLabel(start)).toBe("30 Nov – 6 Dec 2026");
  });

  it("label pill minggu", () => {
    const hendra = SAMPLE_ABSENCES.find((a) => a.employeeId === "hendra" && a.type === "late");
    const andi = SAMPLE_ABSENCES.find((a) => a.employeeId === "andi" && a.type === "late");
    expect(absencePillLabel(hendra!)).toBe("Late · pending");
    expect(absencePillLabel(andi!)).toBe("Late · 10:00");
  });

  it("ekspor CSV dan iCal", () => {
    const [headers, rows] = calendarCsv(calendar, SAMPLE_ABSENCES.slice(0, 1));
    expect(headers[0]).toBe("Employee");
    expect(rows[0]).toEqual([
      "Bagus Santoso",
      "Marketing",
      "Annual leave",
      "1 Dec 2026",
      "4 Dec 2026",
      4,
      "Approved",
    ]);
    const ics = calendarIcs(calendar, SAMPLE_ABSENCES.slice(0, 1));
    expect(ics).toContain("DTSTART;VALUE=DATE:20261201");
    expect(ics).toContain("DTEND;VALUE=DATE:20261205");
  });
});
