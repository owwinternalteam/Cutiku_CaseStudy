import { getBalanceSummary } from "@/features/balance";
import { getRequestDetail, getRequestHistory } from "@/features/leave-request";
import { getHolidayCalendar } from "@/features/policy";
import { toCompanyAbsence } from "./employee-requests";
import { SAMPLE_ABSENCES, SAMPLE_EMPLOYEES } from "./sample-calendar";
import type { CompanyAbsence, CompanyCalendar } from "./types";

// Sementara semua pengajuan dari aplikasi milik karyawan contoh (Rina)
const SUBMITTER_ID = "rina";

/** Pengajuan dari aplikasi karyawan, termasuk yang baru diajukan dan hasil keputusan admin */
async function getEmployeeAbsences(): Promise<CompanyAbsence[]> {
  const [history, balance] = await Promise.all([getRequestHistory(), getBalanceSummary()]);
  const details = await Promise.all(history.map((request) => getRequestDetail(request.id)));
  return details.flatMap((detail) => {
    const absence = detail && toCompanyAbsence(detail, SUBMITTER_ID, balance.annual.available);
    return absence ? [absence] : [];
  });
}

/**
 * Kalender perusahaan untuk admin (A-06): semua karyawan, jenis lengkap, dan hari libur dari A-09.
 * Karyawan lain masih DATA CONTOH (Desember 2026); pengajuan Rina dari aplikasi karyawan.
 * Nanti diganti query Supabase, bentuk datanya tetap.
 */
export async function getCompanyCalendar(): Promise<CompanyCalendar> {
  const [{ holidays }, employeeAbsences] = await Promise.all([
    getHolidayCalendar(),
    getEmployeeAbsences(),
  ]);
  return {
    employees: SAMPLE_EMPLOYEES,
    absences: [...SAMPLE_ABSENCES, ...employeeAbsences],
    holidays: holidays.map((holiday) => ({
      date: holiday.date,
      name: holiday.name,
      ...(holiday.deductsAnnual ? { note: "Deducts 1 day annual leave" } : {}),
    })),
    teams: ["Marketing", "Engineering", "Finance", "Sales"],
    approverName: "HR Admin 01",
  };
}
