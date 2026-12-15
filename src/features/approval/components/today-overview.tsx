import { PageHeader } from "@/components/shared/page-header";
import { formatLongDate } from "@/lib/format";
import type { TodayOverview as TodayOverviewData } from "../types";
import { AbsenteeList } from "./absentee-list";
import { AttendanceWeekPanel } from "./attendance-week-panel";
import { NeedsAttentionAlert } from "./needs-attention-alert";
import { NextInQueuePanel } from "./next-in-queue-panel";
import { SummaryBoard } from "./summary-board";

/** Isi halaman dashboard admin hari ini (A-01). */
export function TodayOverview({ data }: { data: TodayOverviewData }) {
  return (
    <>
      <PageHeader
        title={`Hari ini, ${formatLongDate(data.today)}`}
        description="Siapa yang tidak di kantor dan apa yang menunggu keputusanmu."
      />
      <NeedsAttentionAlert
        overdueCount={data.counts.overdue}
        overdueAfterDays={data.overdueAfterDays}
        href="/admin/antrian"
      />
      <SummaryBoard
        counts={data.counts}
        teamSize={data.teamSize}
        overdueAfterDays={data.overdueAfterDays}
      />
      <div className="flex flex-col gap-2 lg:flex-row lg:items-start">
        <AbsenteeList absentees={data.absentees} />
        <div className="flex flex-col gap-2 lg:flex-1">
          <NextInQueuePanel items={data.nextInQueue} />
          <AttendanceWeekPanel days={data.attendanceWeek} />
        </div>
      </div>
    </>
  );
}
