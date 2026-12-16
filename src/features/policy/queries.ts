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
        units: ["full_day", "half_day_morning", "half_day_afternoon"],
        attachmentRequired: false,
        active: true,
      },
      {
        id: "sick",
        name: "Sick leave",
        deductsAnnual: false,
        allowance: "No limit",
        units: ["full_day"],
        attachmentRequired: true,
        active: true,
      },
      {
        id: "special_leave",
        name: "Special leave",
        deductsAnnual: false,
        allowance: "Quota per event · 6 events",
        units: ["full_day"],
        attachmentRequired: false,
        events: [
          { id: "own-marriage", name: "Own marriage", days: 3 },
          { id: "child-marriage", name: "Child's marriage", days: 2 },
          { id: "child-circumcision", name: "Child's circumcision / baptism", days: 2 },
          { id: "wife-birth", name: "Wife gives birth / miscarriage", days: 2 },
          { id: "family-death", name: "Death of spouse, parent, child or in-law", days: 2 },
          { id: "household-death", name: "Death of a household member", days: 1 },
        ],
        active: true,
      },
      {
        id: "maternity",
        name: "Maternity leave",
        deductsAnnual: false,
        allowance: "3 months per event",
        units: ["full_day"],
        attachmentRequired: true,
        active: true,
      },
      {
        id: "unpaid",
        name: "Unpaid leave",
        deductsAnnual: false,
        allowance: "No limit",
        units: ["full_day"],
        attachmentRequired: false,
        active: true,
      },
      {
        id: "late",
        name: "Late arrival",
        deductsAnnual: true,
        deductionDays: 0.5,
        allowance: "Counted from annual balance",
        units: ["half_day_morning"],
        attachmentRequired: false,
        active: true,
      },
      {
        id: "early_leave",
        name: "Early leave",
        deductsAnnual: true,
        deductionDays: 0.5,
        allowance: "Counted from annual balance",
        units: ["half_day_afternoon"],
        attachmentRequired: false,
        active: true,
      },
      {
        id: "wfh",
        name: "WFH",
        deductsAnnual: false,
        allowance: "Monthly quota per employee",
        units: ["full_day", "half_day_morning", "half_day_afternoon"],
        attachmentRequired: false,
        active: true,
      },
    ],
    activatedAt: null,
    employeeCount: 42,
    holidaySummary: { year: 2026, dates: 25, deductingDates: 1 },
    globalSettings: {
      annualAllowanceDays: 12,
      waitingPeriodMonths: 3,
      prorateNewEmployees: true,
      allowWfhDuringWaiting: true,
      pastDatesSickDays: 3,
      overdueReminderWorkdays: 2,
      teamCapacityPercent: 30,
    },
  };
}
