import { describe, expect, it } from "vitest";
import {
  byEmployee,
  byType,
  filterRecords,
  periodLabel,
  periodPresets,
  summarize,
  type ReportFilter,
} from "./report";
import { SAMPLE_RECORDS } from "./sample-records";
import type { ReportEmployee } from "./types";

const TODAY = new Date(2026, 11, 16);
const PRESETS = periodPresets(TODAY);
const range = (key: string) => PRESETS.find((preset) => preset.key === key)!.range;
const EMPLOYEES: ReportEmployee[] = [
  { id: "ra", name: "Rina Anggraini", team: "Marketing", balanceLeft: 6 },
  { id: "hg", name: "Hendra Gunawan", team: "Engineering", balanceLeft: 3.5 },
];
const teamOf = (id: string) => EMPLOYEES.find((e) => e.id === id)?.team;
const records = (filter: Partial<ReportFilter>) =>
  filterRecords(
    SAMPLE_RECORDS,
    { range: range("this_year"), type: "all", team: "all", ...filter },
    teamOf,
  );

describe("rekap cuti", () => {
  it("menulis label periode seperti Figma 14c", () => {
    expect(PRESETS.map((preset) => preset.caption)).toEqual([
      "Dec 2026",
      "Nov 2026",
      "1 Jan – 31 Dec 2026",
      "2025",
    ]);
    expect(periodLabel(range("last_year"), PRESETS)).toBe("2025");
    expect(periodLabel({ start: new Date(2026, 0, 5), end: new Date(2026, 1, 10) }, PRESETS)).toBe(
      "5 Jan – 10 Feb 2026",
    );
  });

  it("menjumlah per karyawan; telat/pulang cepat ikut kolom Annual", () => {
    const [rina, hendra] = byEmployee(EMPLOYEES, records({}));
    expect(rina).toMatchObject({ annual: 2, sick: 1, late: 1, wfh: 18 });
    expect(hendra).toMatchObject({ annual: 7, sick: 2, late: 1.5, wfh: 40 });
  });

  it("menyaring periode, jenis, dan tim", () => {
    expect(records({ range: range("this_month") }).map((r) => r.id)).toEqual(["r2", "r4", "r14"]);
    expect(records({ type: "sick" }).every((r) => r.type === "sick")).toBe(true);
    expect(records({ team: "Marketing" }).every((r) => r.employeeId === "ra")).toBe(true);
  });

  it("meringkas kartu dan tabel per jenis", () => {
    const all = records({});
    expect(summarize(all)).toEqual({
      leaveTaken: 23,
      lateDays: 3,
      lateRequests: 6,
      wfhDays: 110,
      unpaidDays: 1,
    });
    const annual = byType(all).find((row) => row.type === "annual");
    expect(annual).toMatchObject({ days: 17, share: "74%" });
    expect(byType(all).find((row) => row.type === "late")?.share).toBe("counted in Annual");
  });
});
