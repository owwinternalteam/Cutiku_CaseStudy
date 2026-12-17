import { CalendarDays } from "lucide-react";
import { CalendarMonth } from "@/components/shared/calendar-month";
import { Panel } from "@/components/shared/panel";
import { formatMonthYear } from "@/lib/format";
import { buildCalendarEvents, type CalendarView, listAbsencesOn } from "../team-calendar-view";
import type { TeamCalendar } from "../types";
import { CalendarToolbar } from "./calendar-toolbar";
import { DayOutDetail } from "./day-out-detail";
import { TeamTimeline } from "./team-timeline";

type TeamCalendarBoardProps = {
  calendar: TeamCalendar;
  month: Date;
  view: CalendarView;
  today: Date;
};

/** Papan kalender tim: judul bulan, kontrol, lalu tampilan Grid atau List (K-09). */
export function TeamCalendarBoard({ calendar, month, view, today }: TeamCalendarBoardProps) {
  return (
    <Panel
      title={formatMonthYear(month)}
      // Lebar tetap: bulan terlebar ("May 2026", ±67px) + 20%, supaya tidak terpotong atau bergeser
      titleClassName="w-21 shrink-0 tabular-nums"
      icon={CalendarDays}
      actions={<CalendarToolbar month={month} view={view} />}
    >
      {view === "grid" ? (
        <CalendarMonth
          month={month}
          today={today}
          events={buildCalendarEvents(calendar)}
          holidays={calendar.holidays}
          note="Reasons and sick leave types are not shown."
          renderDayDetail={(date) => (
            <DayOutDetail
              date={date}
              absences={listAbsencesOn(calendar, date)}
              teamSize={calendar.members.length}
            />
          )}
        />
      ) : (
        <TeamTimeline calendar={calendar} month={month} today={today} />
      )}
    </Panel>
  );
}
