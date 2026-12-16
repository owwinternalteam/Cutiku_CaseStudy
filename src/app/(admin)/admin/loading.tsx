import { AppShell } from "@/components/shared/app-shell";
import { PageLoading } from "@/components/shared/page-loading";
import { SAMPLE_ADMIN } from "@/app/(admin)/admin-shell";

/** State loading semua halaman admin. Sekaligus jadi batas Suspense, supaya data per request tidak menggagalkan prerender. */
export default function AdminLoading() {
  return (
    <AppShell role="admin" user={SAMPLE_ADMIN} breadcrumbs={[]}>
      <PageLoading />
    </AppShell>
  );
}
