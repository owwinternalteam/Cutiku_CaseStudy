import { CalendarX, Hourglass, ListOrdered } from "lucide-react";
import { formatCount } from "@/lib/format";
import type { TodayOverview } from "../types";
import { KpiCard } from "./kpi-card";
import { OutOfOfficeCard } from "./out-of-office-card";

type SummaryBoardProps = {
  counts: TodayOverview["counts"];
  teamSize: number;
  overdueAfterDays: number;
};

/** Papan ringkasan: tidak di kantor, menunggu terlalu lama, antrian, pembatalan. */
export function SummaryBoard({ counts, teamSize, overdueAfterDays }: SummaryBoardProps) {
  return (
    <section
      aria-label="Ringkasan hari ini"
      className="rounded-board bg-card grid gap-2 p-3 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr]"
    >
      <div className="sm:col-span-2 xl:col-span-1">
        <OutOfOfficeCard count={counts.outOfOffice} total={teamSize} href="/admin/kalender" />
      </div>
      <KpiCard
        title="Menunggu terlalu lama"
        description={`Lebih dari ${overdueAfterDays} hari`}
        icon={Hourglass}
        value={formatCount(counts.overdue)}
        href="/admin/antrian"
        tone="danger"
        illustration="/illustrations/clock-red.png"
      />
      <KpiCard
        title="Antrian"
        description="Menunggu keputusan"
        icon={ListOrdered}
        value={formatCount(counts.queue)}
        href="/admin/antrian"
        tone="success"
        illustration="/illustrations/clock-green.png"
      />
      <KpiCard
        title="Pembatalan"
        description="Cuti disetujui yang mau dibatalkan"
        icon={CalendarX}
        value={formatCount(counts.cancellation)}
        href="/admin/antrian"
        tone="info"
        illustration="/illustrations/document-blue.png"
      />
    </section>
  );
}
