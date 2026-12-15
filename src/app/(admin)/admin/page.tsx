import { AppShell } from "@/components/shared/app-shell";
import { getTodayOverview, TodayOverview } from "@/features/approval";

const SAMPLE_ADMIN = {
  name: "Anggraini Putri",
  subtitle: "HR team",
  avatarSrc: "/sample/avatars/anggraini-putri.png",
};

export default async function AdminOverviewPage() {
  const data = await getTodayOverview();
  return (
    <AppShell
      role="admin"
      user={SAMPLE_ADMIN}
      breadcrumbs={[{ label: "Time off" }, { label: "Overview" }]}
      badges={{ "/admin/antrian": data.counts.queue }}
    >
      <TodayOverview data={data} />
    </AppShell>
  );
}
