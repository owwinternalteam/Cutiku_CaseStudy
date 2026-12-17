import { AdminShell } from "@/app/(admin)/admin-shell";
import { ApprovalQueuePage, getApprovalQueue, initialQueueFilter } from "@/features/approval";
import { getEmployeeDirectory } from "@/features/employee";

/**
 * Antrian approval admin (A-02 s/d A-05). `?filter=overdue` membuka filter menunggu terlalu lama,
 * `?request=<id>` membuka kartu pengajuan itu (dari pencarian global).
 */
export default async function ApprovalQueueRoute({ searchParams }: PageProps<"/admin/antrian">) {
  const [data, directory, params] = await Promise.all([
    getApprovalQueue(),
    getEmployeeDirectory(),
    searchParams,
  ]);
  return (
    <AdminShell
      breadcrumbs={[{ label: "Time off" }, { label: "Approvals" }]}
      badges={{ "/admin/antrian": data.requests.length }}
    >
      <ApprovalQueuePage
        data={data}
        teams={directory.teams}
        initialFilter={initialQueueFilter(params.filter)}
        selectedRequestId={typeof params.request === "string" ? params.request : null}
      />
    </AdminShell>
  );
}
