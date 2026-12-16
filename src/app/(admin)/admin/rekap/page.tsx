import { io } from "next/cache";
import { AdminShell } from "@/app/(admin)/admin-shell";
import { getReportData, ReportPage } from "@/features/report";

export default async function ReportsRoute() {
  // Pilihan periode (bulan ini, tahun ini) dihitung dari tanggal hari ini
  await io();
  const data = await getReportData();
  return (
    <AdminShell breadcrumbs={[{ label: "Time off" }, { label: "Reports" }]}>
      <ReportPage data={data} today={new Date()} />
    </AdminShell>
  );
}
