import { AdminShell } from "@/app/(admin)/admin-shell";
import { getLeavePolicy, LeavePolicyPage } from "@/features/policy";

export default async function LeavePolicyRoute() {
  const data = await getLeavePolicy();
  return (
    <AdminShell breadcrumbs={[{ label: "Time off" }, { label: "Leave policy" }]}>
      <LeavePolicyPage data={data} />
    </AdminShell>
  );
}
