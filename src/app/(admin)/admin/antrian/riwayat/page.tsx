import { AdminShell } from "@/app/(admin)/admin-shell";
import { ApprovalHistoryPage, getApprovalHistory } from "@/features/approval";
import { getEmployeeDirectory } from "@/features/employee";

/** Riwayat keputusan approval (Figma 14–14d) */
export default async function ApprovalHistoryRoute() {
  const [data, directory] = await Promise.all([getApprovalHistory(), getEmployeeDirectory()]);
  return (
    <AdminShell
      breadcrumbs={[
        { label: "Time off" },
        { label: "Approvals", href: "/admin/antrian" },
        { label: "History" },
      ]}
    >
      <ApprovalHistoryPage data={data} teams={directory.teams} />
    </AdminShell>
  );
}
