import { io } from "next/cache";
import { PageHeader } from "@/components/shared/page-header";
import {
  getRequestHistory,
  parseHistoryFilters,
  RequestHistory,
  RequestLeaveButton,
} from "@/features/leave-request";
import { EmployeeShell } from "@/app/(karyawan)/employee-shell";

/** Riwayat pengajuan karyawan (K-06). Filter dibaca dari URL. */
export default async function RequestHistoryPage({ searchParams }: PageProps<"/riwayat">) {
  await io();
  const currentYear = new Date().getFullYear();
  const [requests, filters] = await Promise.all([
    getRequestHistory(),
    searchParams.then((params) => parseHistoryFilters(params, currentYear)),
  ]);
  return (
    <EmployeeShell breadcrumbs={[{ label: "History" }]}>
      <PageHeader
        title="Request history"
        description="All your leave, permit, and WFH requests."
        actions={<RequestLeaveButton />}
      />
      <RequestHistory requests={requests} filters={filters} currentYear={currentYear} />
    </EmployeeShell>
  );
}
