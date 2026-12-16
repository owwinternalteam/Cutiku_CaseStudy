import { CalendarX, DoorOpen, Hourglass, ListOrdered } from "lucide-react";
import { KpiCard } from "@/components/shared/kpi-card";
import { RingCard } from "@/components/shared/ring-card";
import { StatFooter } from "@/components/shared/stat-footer";
import { formatCount, formatDate, formatDays } from "@/lib/format";
import type { BalanceBreakdown, BalanceSummary } from "../types";
import { BalanceBreakdownSheet } from "./balance-breakdown-sheet";

/** Papan saldo di beranda karyawan: cuti tahunan (+ drawer rincian K-02), WFH, sakit, dan cuti lain (K-01). */
export function BalanceBoard({
  balance,
  breakdown,
}: {
  balance: BalanceSummary;
  breakdown: BalanceBreakdown;
}) {
  const { annual, wfh } = balance;
  return (
    <section
      aria-label="Your balance"
      className="rounded-board bg-card grid gap-2 p-3 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr]"
    >
      <div className="sm:col-span-2 xl:col-span-1">
        <RingCard
          title="Annual leave remaining"
          description={<BalanceBreakdownSheet breakdown={breakdown} />}
          icon={DoorOpen}
          ratio={annual.entitlement > 0 ? annual.available / annual.entitlement : 0}
          ringValue={formatDays(annual.available)}
          ringCaption={`of ${formatDays(annual.entitlement)}`}
          footer={
            <StatFooter
              layout="stacked"
              value={`${formatDays(annual.held)} awaiting approval`}
              caption={`Remaining leave expires ${formatDate(annual.expiresOn)}.`}
              href="/riwayat"
              linkLabel="See requests awaiting approval"
            />
          }
        />
      </div>
      <KpiCard
        title="WFH this month"
        description={
          wfh.monthlyQuota === null ? "No monthly limit" : `Of ${wfh.monthlyQuota} monthly quota`
        }
        icon={Hourglass}
        value={
          wfh.monthlyQuota === null
            ? formatCount(wfh.usedThisMonth)
            : `${wfh.usedThisMonth}/${wfh.monthlyQuota}`
        }
        href="/riwayat"
        tone="danger"
        illustration="/illustrations/clock-red.png"
      />
      <KpiCard
        title="Sick leave"
        description={`Days used in ${balance.year}`}
        icon={ListOrdered}
        value={formatCount(balance.sickDaysUsed)}
        href="/riwayat"
        tone="success"
        illustration="/illustrations/clock-green.png"
      />
      <KpiCard
        title="Other leave"
        description="Special · Maternity · Unpaid"
        icon={CalendarX}
        value={formatCount(balance.otherLeaveDaysUsed)}
        href="/riwayat"
        tone="info"
        illustration="/illustrations/document-blue.png"
      />
    </section>
  );
}
