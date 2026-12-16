import { AppShell } from "@/components/shared/app-shell";
import { Skeleton } from "@/components/ui/skeleton";
import { SAMPLE_EMPLOYEE } from "@/app/(karyawan)/employee-shell";

/** State loading semua halaman karyawan: shell tetap tampil, isi diganti kerangka abu-abu. */
export default function EmployeeLoading() {
  return (
    <AppShell role="employee" user={SAMPLE_EMPLOYEE} breadcrumbs={[]}>
      <div role="status" className="flex flex-col gap-6">
        <span className="sr-only">Loading…</span>
        <div className="flex flex-col gap-3">
          <Skeleton className="h-12 w-64 max-w-full" />
          <Skeleton className="h-5 w-48 max-w-full" />
        </div>
        <Skeleton className="rounded-board h-96 w-full" />
      </div>
    </AppShell>
  );
}
