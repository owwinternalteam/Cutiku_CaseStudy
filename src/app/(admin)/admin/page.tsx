import { AdminShell } from "@/app/(admin)/admin-shell";
import { getTodayOverview, TodayOverview } from "@/features/approval";

export default async function AdminOverviewPage() {
  const data = await getTodayOverview();
  return (
    <AdminShell
      breadcrumbs={[{ label: "Time off" }, { label: "Overview" }]}
      badges={{ "/admin/antrian": data.counts.queue }}
    >
      <TodayOverview data={data} />
    </AdminShell>
  );
}
