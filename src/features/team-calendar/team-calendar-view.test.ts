import { describe, expect, it } from "vitest";
import {
  buildCalendarEvents,
  buildTimelineSegments,
  listAbsencesOn,
  parseCalendarParams,
  toMonthParam,
} from "./team-calendar-view";
import type { TeamCalendar } from "./types";

const calendar: TeamCalendar = {
  teamName: "Marketing",
  members: [
    { id: "rina", name: "Rina Anggraini", subtitle: "You" },
    { id: "andi", name: "Andi Wijaya", subtitle: "Marketing" },
  ],
  absences: [
    // Jumat 18 s/d Senin 21 Desember 2026, melewati akhir pekan
    {
      id: "a1",
      memberId: "andi",
      type: "leave",
      start: new Date(2026, 11, 18),
      end: new Date(2026, 11, 21),
    },
    // 23–24 Desember, 24 libur cuti bersama
    {
      id: "a2",
      memberId: "rina",
      type: "leave",
      start: new Date(2026, 11, 23),
      end: new Date(2026, 11, 24),
      pending: true,
    },
    {
      id: "a3",
      memberId: "rina",
      type: "early",
      start: new Date(2026, 11, 18),
      end: new Date(2026, 11, 18),
    },
  ],
  holidays: [{ date: new Date(2026, 11, 24), name: "Christmas collective leave" }],
};

describe("parseCalendarParams", () => {
  const today = new Date(2026, 11, 16);

  it("pakai bulan ini dan grid kalau param kosong", () => {
    expect(parseCalendarParams({}, today)).toEqual({ month: new Date(2026, 11, 1), view: "grid" });
  });

  it("membaca bulan dan tampilan list", () => {
    expect(parseCalendarParams({ month: "2027-01", view: "list" }, today)).toEqual({
      month: new Date(2027, 0, 1),
      view: "list",
    });
  });

  it.each(["2026-13", "2026-00", "abc", ""])("bulan tidak valid %s jatuh ke bulan ini", (month) => {
    expect(parseCalendarParams({ month }, today).month).toEqual(new Date(2026, 11, 1));
  });

  it("menulis param bulan", () => {
    expect(toMonthParam(new Date(2027, 0, 1))).toBe("2027-01");
  });
});

describe("buildCalendarEvents", () => {
  const events = buildCalendarEvents(calendar);

  it("melewati akhir pekan dan hari libur", () => {
    expect(events.filter((e) => e.label === "Andi · Leave").map((e) => e.date.getDate())).toEqual([
      18, 21,
    ]);
    expect(events.filter((e) => e.label === "Rina · Leave").map((e) => e.date.getDate())).toEqual([
      23,
    ]);
  });

  it("pulang cepat berwarna telat dan pending ikut terbawa", () => {
    expect(events.find((e) => e.label === "Rina · Early")?.kind).toBe("late");
    expect(events.find((e) => e.label === "Rina · Leave")?.pending).toBe(true);
  });
});

describe("listAbsencesOn", () => {
  it("urut sesuai daftar anggota", () => {
    expect(listAbsencesOn(calendar, new Date(2026, 11, 18)).map((a) => [a.name, a.type])).toEqual([
      ["Rina Anggraini", "early"],
      ["Andi Wijaya", "leave"],
    ]);
  });

  it("kosong di hari libur dan akhir pekan", () => {
    expect(listAbsencesOn(calendar, new Date(2026, 11, 24))).toEqual([]);
    expect(listAbsencesOn(calendar, new Date(2026, 11, 19))).toEqual([]);
  });
});

describe("buildTimelineSegments", () => {
  it("batang menutupi hari kalender dan dipotong di akhir bulan", () => {
    const long = [
      {
        id: "x",
        memberId: "andi",
        type: "leave" as const,
        start: new Date(2026, 11, 30),
        end: new Date(2027, 0, 2),
      },
    ];
    expect(buildTimelineSegments(long, "andi", new Date(2026, 11, 1))).toEqual([
      { id: "x", type: "leave", pending: undefined, startDay: 30, span: 2 },
    ]);
    expect(buildTimelineSegments(long, "andi", new Date(2027, 0, 1))[0]).toMatchObject({
      startDay: 1,
      span: 2,
    });
    expect(
      buildTimelineSegments(calendar.absences, "andi", new Date(2026, 11, 1))[0],
    ).toMatchObject({
      startDay: 18,
      span: 4,
    });
  });
});
