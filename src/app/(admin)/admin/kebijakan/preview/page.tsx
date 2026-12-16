import { AdminShell } from "@/app/(admin)/admin-shell";
import { BalancePreviewPage, getBalancePreview } from "@/features/policy";

export default async function BalancePreviewRoute() {
  const data = await getBalancePreview();
  return (
    <AdminShell
      breadcrumbs={[
        { label: "Time off" },
        { label: "Leave policy", href: "/admin/kebijakan" },
        { label: "Preview" },
      ]}
    >
      <BalancePreviewPage data={data} />
    </AdminShell>
  );
}
