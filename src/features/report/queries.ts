import { getEmployeeDirectory } from "@/features/employee";
import { SAMPLE_RECORDS } from "./sample-records";
import type { ReportData } from "./types";

/**
 * Data rekap cuti (A-14). Karyawan dan sisa saldo dari data karyawan (A-10),
 * pengajuan disetujui sementara DATA CONTOH. Nanti dihitung di database, bentuk datanya tetap.
 */
export async function getReportData(): Promise<ReportData> {
  const directory = await getEmployeeDirectory();
  return {
    employees: directory.employees
      .filter((employee) => employee.active)
      .map((employee) => ({
        id: employee.id,
        name: employee.name,
        team: employee.team,
        balanceLeft: employee.balance.available,
      })),
    records: SAMPLE_RECORDS,
    teams: directory.teams,
  };
}
