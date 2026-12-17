import { io } from "next/cache";
import { AdminShell } from "@/app/(admin)/admin-shell";
import { CompanyCalendarPage, getCompanyCalendar } from "@/features/company-calendar";

export default async function CompanyCalendarRoute() {
  // Bulan awal dan tanda "Today" dihitung dari tanggal hari ini
  await io();
  const calendar = await getCompanyCalendar();
  return (
    <AdminShell breadcrumbs={[{ label: "Time off" }, { label: "Calendar" }]}>
      <CompanyCalendarPage calendar={calendar} today={new Date()} />
    </AdminShell>
  );
}
