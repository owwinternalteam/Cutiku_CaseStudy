import { AppShell } from "@/components/shared/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import {
  getRequestHistory,
  parseHistoryFilters,
  RequestHistory,
  RequestLeaveButton,
} from "@/features/leave-request";

// Sementara: karyawan contoh dari Figma. Diganti user login begitu B-01 jalan.
const SAMPLE_EMPLOYEE = { name: "Rina Anggraini", subtitle: "Marketing team" };

/** Riwayat pengajuan karyawan (K-06). Filter dibaca dari URL. */
export default async function RequestHistoryPage({ searchParams }: PageProps<"/riwayat">) {
  const currentYear = new Date().getFullYear();
  const [requests, filters] = await Promise.all([
    getRequestHistory(),
    searchParams.then((params) => parseHistoryFilters(params, currentYear)),
  ]);
  return (
    <AppShell role="employee" user={SAMPLE_EMPLOYEE} breadcrumbs={[{ label: "History" }]}>
      <PageHeader
        title="Request history"
        description="All your leave, permit, and WFH requests."
        actions={<RequestLeaveButton />}
      />
      <RequestHistory requests={requests} filters={filters} currentYear={currentYear} />
    </AppShell>
  );
}
