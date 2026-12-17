import { io } from "next/cache";
import { AdminShell } from "@/app/(admin)/admin-shell";
import { EmployeesPage, getEmployeeDirectory } from "@/features/employee";

/** Halaman karyawan (A-10 s/d A-13). `?employee=<id>` membuka drawer detail (dari pencarian global). */
export default async function EmployeesRoute({ searchParams }: PageProps<"/admin/karyawan">) {
  // Status "Waiting period" dihitung dari tanggal hari ini, jadi dibaca per request
  await io();
  const [data, params] = await Promise.all([getEmployeeDirectory(), searchParams]);
  return (
    <AdminShell breadcrumbs={[{ label: "People" }, { label: "Employees" }]}>
      <EmployeesPage
        data={data}
        today={new Date()}
        openEmployeeId={typeof params.employee === "string" ? params.employee : null}
      />
    </AdminShell>
  );
}
