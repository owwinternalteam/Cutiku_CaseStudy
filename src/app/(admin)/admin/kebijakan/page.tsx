import { AppShell } from "@/components/shared/app-shell";
import { getLeavePolicy, LeavePolicyPage } from "@/features/policy";

// Sementara: user contoh sampai login (B-01) jalan, sama seperti dashboard admin.
const SAMPLE_ADMIN = {
  name: "Anggraini Putri",
  subtitle: "HR team",
  avatarSrc: "/sample/avatars/anggraini-putri.png",
};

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
