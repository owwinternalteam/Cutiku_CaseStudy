import { CalendarDays } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { formatLongDate } from "@/lib/format";
import type { TodayOverview as TodayOverviewData } from "../types";
import { AbsenteeList } from "./absentee-list";
import { AttendanceWeekPanel } from "./attendance-week-panel";
import { NeedsAttentionAlert } from "./needs-attention-alert";
import { NextInQueuePanel } from "./next-in-queue-panel";
import { SummaryBoard } from "./summary-board";

/** Isi halaman dashboard admin hari ini (A-01, Figma 08–08e). Kosong (08b): semua di kantor dan antrian kosong. */
export function TodayOverview({ data }: { data: TodayOverviewData }) {
  return (
    <>
      <PageHeader
        title={`Today, ${formatLongDate(data.today)}`}
        description="Who is out of office and what needs your decision."
      />
      <NeedsAttentionAlert
        overdueCount={data.counts.overdue}
        overdueAfterWorkdays={data.overdueAfterWorkdays}
        href="/admin/antrian"
      />
      <SummaryBoard
        counts={data.counts}
        teamSize={data.teamSize}
        overdueAfterWorkdays={data.overdueAfterWorkdays}
      />
      {data.absentees.length === 0 && data.nextInQueue.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="Everyone is in today and the queue is empty."
          description="New requests will appear here and in Approvals. You will also get an email for each new request."
          action={{ label: "Open calendar", href: "/admin/kalender" }}
        />
      ) : (
        <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch">
          <AbsenteeList absentees={data.absentees} />
          <div className="flex flex-col gap-2 lg:flex-1">
            <NextInQueuePanel items={data.nextInQueue} />
            <AttendanceWeekPanel days={data.attendanceWeek} />
          </div>
        </div>
      )}
    </>
  );
}
