import type { GlobalRule, GlobalSettings } from "./types";

/** "1 day", "3 days" */
function count(value: number, unit: string): string {
  return `${value} ${unit}${value === 1 ? "" : "s"}`;
}

/** Isi tile "Global rules" dari angka aturan umum. Urutan mengikuti Figma. */
export function describeGlobalRules(settings: GlobalSettings): GlobalRule[] {
  return [
    {
      key: "annual-allowance",
      label: "Annual allowance",
      value: `${count(settings.annualAllowanceDays, "day")} on 1 January`,
    },
    { key: "unused-balance", label: "Unused balance", value: "Expires 31 Dec · no carry-forward" },
    {
      key: "new-employees",
      label: "New employees",
      value: settings.prorateNewEmployees
        ? "Prorated 1 day per full month"
        : "Full allowance from the join date",
    },
    {
      key: "waiting-period",
      label: "Waiting period",
      value: `${count(settings.waitingPeriodMonths, "month")} · ${
        settings.allowWfhDuringWaiting ? "WFH still allowed" : "no WFH"
      }`,
    },
    {
      key: "past-dates",
      label: "Past dates",
      value: `Sick leave only · max ${count(settings.pastDatesSickDays, "day")} back`,
    },
    {
      key: "overdue-reminder",
      label: "Overdue reminder",
      value: `After ${count(settings.overdueReminderWorkdays, "workday")}`,
    },
    {
      key: "team-capacity",
      label: "Team capacity warning",
      value: `When ≥ ${settings.teamCapacityPercent}% of a team is off`,
    },
    { key: "half-day-units", label: "Half-day units", value: "½ day morning · ½ day afternoon" },
  ];
}
