import { describe, expect, it } from "vitest";
import { describeGlobalRules } from "./global-rules";
import type { GlobalSettings } from "./types";

const DEFAULTS: GlobalSettings = {
  annualAllowanceDays: 12,
  waitingPeriodMonths: 3,
  prorateNewEmployees: true,
  allowWfhDuringWaiting: true,
  pastDatesSickDays: 3,
  overdueReminderWorkdays: 2,
  teamCapacityPercent: 30,
};

const valueOf = (settings: GlobalSettings, key: string) =>
  describeGlobalRules(settings).find((rule) => rule.key === key)?.value;

describe("describeGlobalRules", () => {
  it("menghasilkan teks yang sama dengan Figma untuk nilai bawaan", () => {
    expect(valueOf(DEFAULTS, "annual-allowance")).toBe("12 days on 1 January");
    expect(valueOf(DEFAULTS, "waiting-period")).toBe("3 months · WFH still allowed");
    expect(valueOf(DEFAULTS, "overdue-reminder")).toBe("After 2 workdays");
    expect(valueOf(DEFAULTS, "team-capacity")).toBe("When ≥ 30% of a team is off");
  });

  it("memakai bentuk tunggal untuk angka 1", () => {
    const settings = { ...DEFAULTS, waitingPeriodMonths: 1, overdueReminderWorkdays: 1 };
    expect(valueOf(settings, "waiting-period")).toBe("1 month · WFH still allowed");
    expect(valueOf(settings, "overdue-reminder")).toBe("After 1 workday");
  });

  it("mengikuti saklar WFH dan prorata", () => {
    const settings = { ...DEFAULTS, allowWfhDuringWaiting: false, prorateNewEmployees: false };
    expect(valueOf(settings, "waiting-period")).toBe("3 months · no WFH");
    expect(valueOf(settings, "new-employees")).toBe("Full allowance from the join date");
  });
});
