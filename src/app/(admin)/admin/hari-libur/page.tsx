import { AdminShell } from "@/app/(admin)/admin-shell";
import { getHolidayCalendar, HolidaysPage } from "@/features/policy";

export default async function HolidaysRoute() {
  const data = await getHolidayCalendar();
  return (
    <AdminShell breadcrumbs={[{ label: "Time off" }, { label: "Holidays" }]}>
      <HolidaysPage data={data} />
    </AdminShell>
  );
}
