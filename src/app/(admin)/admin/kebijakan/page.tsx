import { AdminShell } from "@/app/(admin)/admin-shell";
import { LeavePolicyPage } from "@/features/policy";

/** Jenis cuti & kebijakan (A-07). Datanya dari draf di layout `/admin/kebijakan`. */
export default function LeavePolicyRoute() {
  return (
    <AdminShell breadcrumbs={[{ label: "Time off" }, { label: "Leave policy" }]}>
      <LeavePolicyPage />
    </AdminShell>
  );
}
