import { AppShell } from "@/components/shared/app-shell";
import { PageLoading } from "@/components/shared/page-loading";
import { SAMPLE_EMPLOYEE } from "@/app/(karyawan)/employee-shell";

/** State loading semua halaman karyawan: shell tetap tampil, isi diganti kerangka abu-abu. */
export default function EmployeeLoading() {
  return (
    <AppShell role="employee" user={SAMPLE_EMPLOYEE} breadcrumbs={[]}>
      <PageLoading />
    </AppShell>
  );
}
