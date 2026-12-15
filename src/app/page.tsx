import { AppShell } from "@/components/shared/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { BalanceBoard, getBalanceSummary } from "@/features/balance";
import { formatLongDate } from "@/lib/format";

// Sementara: karyawan contoh dari Figma. Diganti user login begitu B-01 jalan.
const SAMPLE_EMPLOYEE = { name: "Rina Anggraini", subtitle: "Marketing team" };
const SAMPLE_TODAY = new Date(2026, 11, 3);

/** Beranda karyawan (K-01). */
export default async function HomePage() {
  const balance = await getBalanceSummary();
  return (
    <AppShell role="employee" user={SAMPLE_EMPLOYEE} breadcrumbs={[{ label: "Home" }]}>
      <PageHeader title="Hi, Rina" description={formatLongDate(SAMPLE_TODAY)} />
      <BalanceBoard balance={balance} />
    </AppShell>
  );
}
