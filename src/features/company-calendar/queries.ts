import { getHolidayCalendar } from "@/features/policy";
import { SAMPLE_ABSENCES, SAMPLE_EMPLOYEES } from "./sample-calendar";
import type { CompanyCalendar } from "./types";

/**
 * Kalender perusahaan untuk admin (A-06): semua karyawan, jenis lengkap, dan hari libur dari A-09.
 * Sementara pakai DATA CONTOH (Desember 2026). Nanti diganti query Supabase, bentuk datanya tetap.
 */
export async function getCompanyCalendar(): Promise<CompanyCalendar> {
  const { holidays } = await getHolidayCalendar();
  return {
    employees: SAMPLE_EMPLOYEES,
    absences: SAMPLE_ABSENCES,
    holidays: holidays.map((holiday) => ({
      date: holiday.date,
      name: holiday.name,
      ...(holiday.deductsAnnual ? { note: "Deducts 1 day annual leave" } : {}),
    })),
    teams: ["Marketing", "Engineering", "Finance", "Sales"],
    approverName: "HR Admin 01",
  };
}
