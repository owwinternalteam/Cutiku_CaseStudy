import Link from "next/link";
import { AppShell } from "@/components/shared/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { BalanceBoard, getBalanceSummary } from "@/features/balance";
import { ActiveRequestsPanel, getActiveRequests } from "@/features/leave-request";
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
  const [balance, requests, team, holidays] = await Promise.all([
    getBalanceSummary(),
    getActiveRequests(),
    getTeamToday(),
    getUpcomingHolidays(),
  ]);
  return (
    <AppShell role="employee" user={SAMPLE_EMPLOYEE} breadcrumbs={[{ label: "Home" }]}>
      <PageHeader
        title="Hi, Rina"
        description={formatLongDate(SAMPLE_TODAY)}
        actions={
          <Link
            href="/pengajuan/baru"
            className="rounded-control text-body text-text-inverse shadow-raised focus-visible:ring-ring flex h-11 items-center justify-center bg-(image:--gradient-raised) px-5 font-medium focus-visible:ring-2 focus-visible:outline-none"
          >
            Request leave or permit
          </Link>
        }
      />
      <BalanceBoard balance={balance} />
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
