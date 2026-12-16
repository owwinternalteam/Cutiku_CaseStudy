import { io } from "next/cache";
import { AdminShell } from "@/app/(admin)/admin-shell";
import { EmployeesPage, getEmployeeDirectory } from "@/features/employee";

export default async function EmployeesRoute() {
  // Status "Waiting period" dihitung dari tanggal hari ini, jadi dibaca per request
  await io();
  const data = await getEmployeeDirectory();
  return (
    <AdminShell breadcrumbs={[{ label: "People" }, { label: "Employees" }]}>
      <EmployeesPage data={data} today={new Date()} />
    </AdminShell>
  );
}
