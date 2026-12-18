import { CalendarX, Hourglass, ListOrdered } from "lucide-react";
import { formatCount } from "@/lib/format";
import type { TodayOverview } from "../types";
import { KpiCard } from "@/components/shared/kpi-card";
import { OutOfOfficeCard } from "./out-of-office-card";
import { workdaysLabel } from "../approval-queue";

type SummaryBoardProps = {
  counts: TodayOverview["counts"];
  teamSize: number;
  overdueAfterWorkdays: number;
};

/** Papan ringkasan: tidak di kantor, menunggu terlalu lama, antrian, pembatalan. */
export function SummaryBoard({ counts, teamSize, overdueAfterWorkdays }: SummaryBoardProps) {
  return (
    <section
      aria-label="Today's summary"
      className="rounded-board bg-card grid gap-2 p-3 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr]"
    >
      <div className="sm:col-span-2 xl:col-span-1">
        <OutOfOfficeCard count={counts.outOfOffice} total={teamSize} href="/admin/kalender" />
      </div>
      <KpiCard
        title="Waiting too long"
        description={`More than ${workdaysLabel(overdueAfterWorkdays)}`}
        icon={Hourglass}
        value={formatCount(counts.overdue)}
        href="/admin/antrian"
        tone="danger"
        illustration="/illustrations/clock-red.png"
      />
      <KpiCard
        title="Queue"
        description="Awaiting decision"
        icon={ListOrdered}
        value={formatCount(counts.queue)}
        href="/admin/antrian"
        tone="success"
        illustration="/illustrations/clock-green.png"
      />
      <KpiCard
        title="Cancellation"
        description="Approved leave to be cancelled"
        icon={CalendarX}
        value={formatCount(counts.cancellation)}
        href="/admin/antrian"
        tone="info"
        illustration="/illustrations/document-blue.png"
      />
    </section>
  );
}
