import { AppShell } from "@/components/shared/app-shell";
import { getLeavePolicy, LeavePolicyPage } from "@/features/policy";
import { SAMPLE_ADMIN } from "./sample-admin";

export default async function LeavePolicyRoute() {
  const data = await getLeavePolicy();
  return (
    <AppShell
      role="admin"
      user={SAMPLE_ADMIN}
      breadcrumbs={[{ label: "Time off" }, { label: "Leave policy" }]}
    >
      <LeavePolicyPage data={data} />
    </AppShell>
  );
}
