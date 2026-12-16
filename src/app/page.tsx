import { AppShell } from "@/components/shared/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { BalanceBoard, getBalanceBreakdown, getBalanceSummary } from "@/features/balance";
import {
  ActiveRequestsPanel,
  getActiveRequests,
  RequestLeaveButton,
} from "@/features/leave-request";
import {
  getTeamToday,
  getUpcomingHolidays,
  TeamTodayPanel,
  UpcomingHolidaysPanel,
} from "@/features/team-calendar";
import { formatLongDate } from "@/lib/format";

// Sementara: karyawan contoh dari Figma. Diganti user login begitu B-01 jalan.
const SAMPLE_EMPLOYEE = { name: "Rina Anggraini", subtitle: "Marketing team" };
const SAMPLE_TODAY = new Date(2026, 11, 3);

/** Beranda karyawan (K-01). */
export default async function HomePage() {
  const [balance, breakdown, requests, team, holidays] = await Promise.all([
    getBalanceSummary(),
    getBalanceBreakdown(),
    getActiveRequests(),
    getTeamToday(),
    getUpcomingHolidays(),
  ]);
  return (
    <AppShell role="employee" user={SAMPLE_EMPLOYEE} breadcrumbs={[{ label: "Home" }]}>
      <PageHeader
        title="Hi, Rina"
        description={formatLongDate(SAMPLE_TODAY)}
        actions={<RequestLeaveButton />}
      />
      <BalanceBoard balance={balance} breakdown={breakdown} />
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <ActiveRequestsPanel requests={requests} />
        <div className="flex flex-col gap-4 lg:w-104">
          <TeamTodayPanel team={team} />
          <UpcomingHolidaysPanel holidays={holidays} />
        </div>
      </div>
    </AppShell>
  );
}
