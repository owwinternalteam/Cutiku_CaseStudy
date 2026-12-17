"use client";

import { useState } from "react";
import { CalendarLegend, CalendarMonth } from "@/components/shared/calendar-month";
import { FilterBar, type FilterDefinition } from "@/components/shared/filter-bar";
import { PageHeader } from "@/components/shared/page-header";
import { buildCalendarEvents, TeamTimeline } from "@/features/team-calendar";
import { addDays, addMonths } from "@/lib/calendar";
import { downloadCsv, downloadText, toCsv } from "@/lib/csv";
import { formatMonthYear } from "@/lib/format";
import {
  absencesBetween,
  absencesOn,
  type CalendarFilter,
  calendarCsv,
  calendarIcs,
  filterAbsences,
  startOfWeek,
  toTeamCalendar,
  type TypeFilter,
  typeCounts,
  weekLabel,
} from "../company-calendar";
import type { CompanyCalendar } from "../types";
import { CalendarControls, type CompanyCalendarView } from "./calendar-controls";
import { DAY_POPOVER_CLASS, DayOutList } from "./day-out-list";
import { type ExportFormat, ExportMenu } from "./export-menu";
import { WeekView } from "./week-view";

type CompanyCalendarPageProps = { calendar: CompanyCalendar; today: Date };

function filterDefinitions(calendar: CompanyCalendar, team: string): FilterDefinition[] {
  const counts = typeCounts(calendar, team);
  const headcount = (name: string) => calendar.employees.filter((e) => e.team === name).length;
  const types: [TypeFilter, string][] = [
    ["all", "All types"],
    ["annual", "Annual leave"],
    ["sick", "Sick leave"],
    ["wfh", "WFH"],
    ["late", "Late arrival / early"],
  ];
  return [
    {
      key: "type",
      label: "Type",
      options: types.map(([value, label]) => ({ value, label, count: counts[value] })),
      description: "Filters calendar events by type.",
    },
    {
      key: "team",
      label: "Team",
      description: "Shows headcount per team.",
      options: [
        { value: "all", label: "All teams", count: calendar.employees.length },
        ...calendar.teams.map((name) => ({ value: name, label: name, count: headcount(name) })),
      ],
    },
  ];
}

/** Kalender seluruh karyawan untuk admin: Month, Week, List, filter, dan ekspor (A-06, Figma 10–10n). */
export function CompanyCalendarPage({ calendar, today }: CompanyCalendarPageProps) {
  const [view, setView] = useState<CompanyCalendarView>("month");
  const [anchor, setAnchor] = useState(today);
  const [filter, setFilter] = useState<CalendarFilter>({ type: "all", team: "all" });

  const month = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
  const weekStart = startOfWeek(anchor);
  const absences = filterAbsences(calendar, filter);
  const teamCalendar = toTeamCalendar(calendar, filter);
  const team =
    filter.team === "all" ? undefined : { name: filter.team, size: teamCalendar.members.length };
  const range: [Date, Date] =
    view === "week"
      ? [weekStart, addDays(weekStart, 6)]
      : [month, addDays(addMonths(month, 1), -1)];

  function step(direction: -1 | 1) {
    setAnchor(view === "week" ? addDays(weekStart, direction * 7) : addMonths(month, direction));
  }

  function exportView(format: ExportFormat) {
    const rows = absencesBetween(absences, ...range);
    const name = `company-calendar-${range[0].toISOString().slice(0, 10)}`;
    if (format === "csv") downloadCsv(`${name}.csv`, toCsv(...calendarCsv(calendar, rows)));
    else downloadText(`${name}.ics`, calendarIcs(calendar, rows), "text/calendar;charset=utf-8");
  }

  const scope = team ? `${team.name} only, who is out per day.` : "Everyone who is out, per day.";
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Company calendar"
        description={`${scope} Pending requests are shown dashed.`}
        actions={
          <CalendarControls
            view={view}
            onViewChange={setView}
            periodLabel={view === "week" ? weekLabel(weekStart) : formatMonthYear(month)}
            month={month}
            today={today}
            onStep={step}
            onJump={setAnchor}
          />
        }
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterBar
          filters={filterDefinitions(calendar, filter.team)}
          value={filter}
          onChange={(next) =>
            setFilter({ type: (next.type ?? "all") as TypeFilter, team: next.team ?? "all" })
          }
          label="Calendar filters"
          variant="solid"
        />
        <ExportMenu onExport={exportView} />
      </div>
      {view === "month" ? (
        <CalendarMonth
          month={month}
          today={today}
          events={buildCalendarEvents(teamCalendar)}
          holidays={calendar.holidays}
          busyThreshold={1}
          detailClassName={DAY_POPOVER_CLASS}
          detailSide="right"
          renderDayDetail={(date) => (
            <DayOutList
              date={date}
              today={today}
              absences={absencesOn(absences, date)}
              calendar={calendar}
              team={team}
            />
          )}
        />
      ) : (
        <div className="flex flex-col gap-4">
          <CalendarLegend />
          {view === "week" ? (
            <WeekView weekStart={weekStart} absences={absences} calendar={calendar} />
          ) : (
            <TeamTimeline
              calendar={teamCalendar}
              month={month}
              today={today}
              nameLabel="Employee"
            />
          )}
        </div>
      )}
    </div>
  );
}
