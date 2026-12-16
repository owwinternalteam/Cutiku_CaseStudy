import type { LeavePolicy } from "./types";

/**
 * Data halaman jenis cuti & kebijakan (A-07).
 * Sementara pakai DATA CONTOH dari Figma. Nanti diganti query Supabase, bentuk datanya tetap.
 */
export async function getLeavePolicy(): Promise<LeavePolicy> {
  return {
    setupSteps: [
      { label: "Template", status: "done" },
      { label: "Rules per type", status: "current" },
      { label: "Holidays & collective leave", status: "upcoming" },
      { label: "Employees & opening balance", status: "upcoming" },
      { label: "WFH allowance", status: "upcoming" },
      { label: "Preview", status: "upcoming" },
    ],
    leaveTypes: [
      {
        id: "annual",
        name: "Annual leave",
        deductsAnnual: true,
        allowance: "12 days / year, granted 1 Jan",
        active: true,
      },
      { id: "sick", name: "Sick leave", deductsAnnual: false, allowance: "No limit", active: true },
      {
        id: "special_leave",
        name: "Special leave",
        deductsAnnual: false,
        allowance: "Quota per event · 6 events",
        active: true,
      },
      {
        id: "maternity",
        name: "Maternity leave",
        deductsAnnual: false,
        allowance: "3 months per event",
        active: true,
      },
      {
        id: "unpaid",
        name: "Unpaid leave",
        deductsAnnual: false,
        allowance: "No limit",
        active: true,
      },
      {
        id: "late",
        name: "Late arrival",
        deductsAnnual: true,
        deductionDays: 0.5,
        allowance: "Counted from annual balance",
        active: true,
      },
      {
        id: "early_leave",
        name: "Early leave",
        deductsAnnual: true,
        deductionDays: 0.5,
        allowance: "Counted from annual balance",
        active: true,
      },
      {
        id: "wfh",
        name: "WFH",
        deductsAnnual: false,
        allowance: "Monthly quota per employee",
        active: true,
      },
    ],
    globalRules: [
      { key: "annual-allowance", label: "Annual allowance", value: "12 days on 1 January" },
      {
        key: "unused-balance",
        label: "Unused balance",
        value: "Expires 31 Dec · no carry-forward",
      },
      { key: "new-employees", label: "New employees", value: "Prorated 1 day per full month" },
      { key: "waiting-period", label: "Waiting period", value: "3 months · WFH still allowed" },
      { key: "past-dates", label: "Past dates", value: "Sick leave only · max 3 days back" },
      { key: "overdue-reminder", label: "Overdue reminder", value: "After 2 workdays" },
      {
        key: "team-capacity",
        label: "Team capacity warning",
        value: "When ≥ 30% of a team is off",
      },
      { key: "half-day-units", label: "Half-day units", value: "½ day morning · ½ day afternoon" },
    ],
  };
}
