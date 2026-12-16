import { Skeleton } from "@/components/ui/skeleton";

/** Isi state loading halaman: kerangka judul dan papan abu-abu. Dipasang di dalam AppShell. */
export function PageLoading() {
  return (
    <div role="status" className="flex flex-col gap-6">
      <span className="sr-only">Loading…</span>
      <div className="flex flex-col gap-3">
        <Skeleton className="h-12 w-64 max-w-full" />
        <Skeleton className="h-5 w-48 max-w-full" />
      </div>
      <Skeleton className="rounded-board h-96 w-full" />
    </div>
  );
}
