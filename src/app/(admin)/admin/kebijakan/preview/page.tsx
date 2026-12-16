import { AppShell } from "@/components/shared/app-shell";
import { BalancePreviewPage, getBalancePreview } from "@/features/policy";
import { SAMPLE_ADMIN } from "../sample-admin";

export default async function BalancePreviewRoute() {
  const data = await getBalancePreview();
  return (
    <AppShell
      role="admin"
      user={SAMPLE_ADMIN}
      breadcrumbs={[
        { label: "Time off" },
        { label: "Leave policy", href: "/admin/kebijakan" },
        { label: "Preview" },
      ]}
    >
      <BalancePreviewPage data={data} />
    </AppShell>
  );
}
