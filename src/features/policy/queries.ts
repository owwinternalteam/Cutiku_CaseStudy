import { summarizeHolidays } from "./holidays";
import { SAMPLE_HOLIDAYS } from "./sample-holidays";
import type {
  BalancePreview,
  HolidayCalendar,
  LeavePolicy,
  LeaveType,
  PolicySetupStep,
} from "./types";

const SETUP_STEP_LABELS = [
  "Template",
  "Rules per type",
  "Holidays & collective leave",
  "Employees & opening balance",
  "WFH allowance",
  "Preview",
];

/** Stepper setup awal dengan langkah ke-`current` (mulai 0) yang sedang dikerjakan */
function setupSteps(current: number): PolicySetupStep[] {
  return SETUP_STEP_LABELS.map((label, index) => {
    if (index < current) return { label, status: "done" };
    return { label, status: index === current ? "current" : "upcoming" };
  });
}

const EMPLOYEE_COUNT = 42;
const HOLIDAY_SUMMARY = summarizeHolidays(SAMPLE_HOLIDAYS, 2026);

/** Template jenis cuti berdasarkan aturan umum di Indonesia (DATA CONTOH dari Figma) */
const TEMPLATE_LEAVE_TYPES: LeaveType[] = [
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
];

/**
 * Data halaman jenis cuti & kebijakan (A-07).
 * Sementara pakai DATA CONTOH dari Figma. Nanti diganti query Supabase, bentuk datanya tetap.
 */
export async function getLeavePolicy(): Promise<LeavePolicy> {
  return {
    setupSteps: setupSteps(1),
    leaveTypes: TEMPLATE_LEAVE_TYPES,
    templateLeaveTypes: TEMPLATE_LEAVE_TYPES,
    activatedAt: null,
    employeeCount: EMPLOYEE_COUNT,
    holidaySummary: HOLIDAY_SUMMARY,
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

/**
 * Data preview saldo (frame Figma 11c). DATA CONTOH: 6 dari 42 karyawan.
 * Nanti dihitung di database dari kebijakan draf (ADR 0002), bentuk datanya tetap.
 */
export async function getBalancePreview(): Promise<BalancePreview> {
  const active = { status: "active" as const, allowanceDays: 12, collectiveDays: -1 };
  return {
    setupSteps: setupSteps(5),
    employeeCount: EMPLOYEE_COUNT,
    proratedCount: 2,
    waitingCount: 1,
    waitingPeriodMonths: 3,
    negativeCount: 0,
    attention: {
      employeeName: "Fajar",
      message:
        "Fajar joined 5 Oct 2026: 2 prorated days, minus 1 collective leave day (24 Dec). His waiting period ends 5 Jan 2027, after the balance expires on 31 Dec.",
    },
    rows: [
      {
        id: "ra",
        name: "Rina Anggraini",
        team: "Marketing",
        joinDate: new Date(2022, 1, 1),
        ...active,
        usedDays: 2,
        pendingDays: 3,
        availableDays: 6,
      },
      {
        id: "aw",
        name: "Andi Wijaya",
        team: "Marketing",
        joinDate: new Date(2021, 2, 3),
        ...active,
        usedDays: 5,
        pendingDays: 0,
        availableDays: 6,
      },
      {
        id: "hg",
        name: "Hendra Gunawan",
        team: "Engineering",
        joinDate: new Date(2023, 7, 10),
        ...active,
        usedDays: 7,
        pendingDays: 0.5,
        availableDays: 3.5,
      },
      {
        id: "sd",
        name: "Sari Dewanti",
        team: "Finance",
        joinDate: new Date(2025, 0, 6),
        ...active,
        usedDays: 4,
        pendingDays: 0,
        availableDays: 7,
      },
      {
        id: "pa",
        name: "Putri Ayu",
        team: "Engineering",
        joinDate: new Date(2026, 5, 1),
        status: "prorated",
        statusNote: "Jul–Dec · eligible since 1 Sep",
        allowanceDays: 6,
        collectiveDays: -1,
        usedDays: 0,
        pendingDays: 0,
        availableDays: 5,
      },
      {
        id: "fn",
        name: "Fajar Nugraha",
        team: "Finance",
        joinDate: new Date(2026, 9, 5),
        status: "waiting",
        statusNote: "Eligible 5 Jan 2027",
        allowanceDays: 2,
        collectiveDays: -1,
        usedDays: 0,
        pendingDays: 0,
        availableDays: 1,
      },
    ],
    activeTypeCount: TEMPLATE_LEAVE_TYPES.filter((type) => type.active).length,
    holidaySummary: HOLIDAY_SUMMARY,
  };
}

/**
 * Data halaman hari libur & cuti bersama (A-09).
 * Sementara pakai DATA CONTOH dari Figma 12. Nanti diganti query Supabase, bentuk datanya tetap.
 */
export async function getHolidayCalendar(): Promise<HolidayCalendar> {
  return {
    year: 2026,
    holidays: SAMPLE_HOLIDAYS,
    sources: { 2026: "SKB 3 Menteri 2026" },
    employeeCount: EMPLOYEE_COUNT,
  };
}
