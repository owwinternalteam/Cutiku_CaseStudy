import { CalendarDays, Clock, House, Wallet } from "lucide-react";
import { MetricCard } from "@/components/shared/metric-card";
import { formatDays } from "@/lib/format";
import type { summarize } from "../report";

/** Empat kartu ringkasan rekap (Figma 14) */
export function ReportMetrics({ summary }: { summary: ReturnType<typeof summarize> }) {
  return (
    <section
      aria-label="Summary"
      className="rounded-board bg-card grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 lg:grid-cols-4"
    >
      <MetricCard
        icon={CalendarDays}
        tone="violet"
        label="Leave taken"
        value={formatDays(summary.leaveTaken)}
        caption="annual, sick, special, unpaid"
      />
      <MetricCard
        icon={Clock}
        tone="rose"
        label="Late arrival & early leave"
        value={formatDays(summary.lateDays)}
        caption={`${summary.lateRequests} requests × 0.5 day`}
      />
      <MetricCard
        icon={House}
        tone="orange"
        label="WFH"
        value={formatDays(summary.wfhDays)}
        caption="not deducted from leave"
      />
      <MetricCard
        icon={Wallet}
        tone="blue"
        label="Unpaid leave"
        value={formatDays(summary.unpaidDays)}
        caption="flag for payroll"
      />
    </section>
  );
}
