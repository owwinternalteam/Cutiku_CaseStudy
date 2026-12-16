import { getLeavePolicy } from "@/features/policy";
import { SAMPLE_ACTIVITY, SAMPLE_EMPLOYEES } from "./sample-employees";
import type { EmployeeDirectory } from "./types";

const TEAMS = ["Engineering", "Finance", "Marketing", "Sales", "Operations"];

/**
 * Data halaman karyawan (A-10 s/d A-13).
 * Sementara pakai DATA CONTOH dari Figma 13. Nanti diganti query Supabase, bentuk datanya tetap.
 * Aturan prorata dan masa tunggu dibaca dari kebijakan (A-07).
 */
export async function getEmployeeDirectory(): Promise<EmployeeDirectory> {
  const { globalSettings } = await getLeavePolicy();
  return {
    employees: SAMPLE_EMPLOYEES,
    teams: TEAMS,
    activity: SAMPLE_ACTIVITY,
    rules: {
      annualAllowanceDays: globalSettings.annualAllowanceDays,
      waitingPeriodMonths: globalSettings.waitingPeriodMonths,
      allowWfhDuringWaiting: globalSettings.allowWfhDuringWaiting,
    },
    adminName: "HR Admin 01",
  };
}
