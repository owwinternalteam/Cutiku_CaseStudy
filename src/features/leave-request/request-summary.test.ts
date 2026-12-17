import { describe, expect, it } from "vitest";
import { countWorkdays } from "@/lib/calendar";
import { buildRequestSummary, type SummaryContext } from "./request-summary";

const context: SummaryContext = {
  annualAvailable: 6,
  wfh: { usedThisMonth: 2, monthlyQuota: 4, monthLabel: "December" },
  holidays: [new Date(2026, 11, 25)],
  lateDeductionDays: 0.5,
  teamOff: { out: 3, size: 8 },
  teamCapacityPercent: 30,
};
const dec = (day: number) => new Date(2026, 11, day);
const value = (summary: ReturnType<typeof buildRequestSummary>, label: string) =>
  summary.rows.find((row) => row.label === label)?.value;

describe("countWorkdays", () => {
  it("tanpa akhir pekan dan hari libur", () => {
    expect(countWorkdays(dec(7), dec(16))).toBe(8);
    expect(countWorkdays(dec(24), dec(28), [dec(25)])).toBe(2);
  });
});

describe("buildRequestSummary", () => {
  it("form kosong (04a): strip, tanpa peringatan", () => {
    const summary = buildRequestSummary({}, { ...context, teamOff: null });
    expect(summary.hero).toMatchObject({ value: "—", from: "6 days" });
    expect(value(summary, "Type")).toBe("Select leave type");
    expect(summary.note).toMatch(/^Choose a leave type and dates/);
    expect(summary.alerts).toEqual([]);
  });

  it("cuti tahunan valid + peringatan tim (04)", () => {
    const summary = buildRequestSummary(
      { type: "annual", startDate: dec(14), endDate: dec(16), reason: "Family" },
      context,
    );
    expect(summary.hero).toMatchObject({ value: "3 days", to: "3 days" });
    expect(value(summary, "Date")).toBe("14–16 Dec 2026");
    expect(value(summary, "Duration")).toBe("3 workdays");
    expect(value(summary, "Deducted")).toBe("−3 days");
    expect(summary.alerts.map((a) => a.title)).toEqual(["Many teammates are off"]);
    expect(summary.canSubmit).toBe(true);
  });

  it("saldo kurang (04e) memblokir submit", () => {
    const summary = buildRequestSummary(
      { type: "annual", startDate: dec(7), endDate: dec(16) },
      { ...context, teamOff: null },
    );
    expect(summary.hero.value).toBe("−2 days");
    expect(summary.alerts[0]).toMatchObject({
      tone: "danger",
      message: "You need 8 workdays, but only 6 days are available.",
    });
    expect(summary.canSubmit).toBe(false);
  });

  it("izin telat (04b): potong 0,5 hari, tampil jam datang", () => {
    const summary = buildRequestSummary(
      { type: "late", startDate: dec(3), time: "10:00" },
      context,
    );
    expect(summary.hero.value).toBe("5.5 days");
    expect(value(summary, "Arrival time")).toBe("10:00");
    expect(value(summary, "Deducted")).toBe("−0.5 days");
    expect(summary.note).toBe("Late arrival counts as 0.5 day of annual leave.");
  });

  it("WFH kuota habis (04c)", () => {
    const summary = buildRequestSummary(
      { type: "wfh", startDate: dec(15), endDate: dec(15) },
      { ...context, wfh: { usedThisMonth: 4, monthlyQuota: 4, monthLabel: "December" } },
    );
    expect(summary.hero).toMatchObject({ label: "WFH quota left", value: "0 days" });
    expect(value(summary, "December WFH quota")).toBe("4 of 4 used");
    expect(summary.alerts[0]?.title).toBe("WFH quota used up");
    expect(summary.canSubmit).toBe(false);
  });

  it("cuti sakit tidak memotong saldo (04d), setengah hari dihitung 0,5", () => {
    const sick = buildRequestSummary(
      { type: "sick", startDate: dec(9), endDate: dec(10) },
      context,
    );
    expect(value(sick, "Deducted")).toBe("0 days");
    expect(sick.hero.value).toBe("6 days");
    const half = buildRequestSummary(
      { type: "annual", startDate: dec(9), endDate: dec(9), durationUnit: "half_day_morning" },
      context,
    );
    expect(value(half, "Duration")).toBe("Half day");
    expect(value(half, "Deducted")).toBe("−0.5 days");
  });

  it("cuti khusus dan melahirkan (04k, 04l)", () => {
    const special = buildRequestSummary(
      {
        type: "special",
        typeDetail: "Own marriage (3 days)",
        startDate: dec(14),
        endDate: dec(16),
      },
      context,
    );
    expect(value(special, "Type")).toBe("Special leave · Own marriage (3 days)");
    const maternity = buildRequestSummary(
      { type: "maternity", startDate: new Date(2027, 1, 1), endDate: new Date(2027, 3, 30) },
      context,
    );
    expect(value(maternity, "Duration")).toBe("3 months");
  });

  it("isian kosong setelah submit (04n)", () => {
    const summary = buildRequestSummary({}, context, { showMissing: true });
    expect(summary.alerts[0]).toMatchObject({
      title: "Complete the required fields",
      message: "Choose a leave type, start & end dates, and add a short reason for HR.",
    });
    expect(summary.canSubmit).toBe(false);
  });
});
