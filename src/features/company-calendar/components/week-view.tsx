"use client";

import { PersonAvatar } from "@/components/shared/person-avatar";
import { Pill } from "@/components/shared/pill";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { addDays, toDateKey } from "@/lib/calendar";
import { formatDayMonth } from "@/lib/format";
import { cn } from "@/lib/utils";
import { absencePillLabel, absencesOn, TYPE_TONE } from "../company-calendar";
import type { CompanyAbsence, CompanyCalendar } from "../types";
import { AbsenceDetail, DETAIL_POPOVER_CLASS } from "./absence-detail";

type WeekViewProps = {
  weekStart: Date;
  absences: CompanyAbsence[];
  calendar: CompanyCalendar;
};

function dayStatus(date: Date, count: number, holiday?: string) {
  if (date.getDay() === 0 || date.getDay() === 6) return "Weekend";
  if (holiday) return holiday;
  return count > 0 ? `${count} out` : "Everyone in";
}

/** Tampilan Minggu: tujuh kolom berisi kartu orang yang off (Figma 10f). */
export function WeekView({ weekStart, absences, calendar }: WeekViewProps) {
  const people = new Map(calendar.employees.map((e) => [e.id, e]));
  const holidays = new Map(calendar.holidays.map((h) => [toDateKey(h.date), h.name]));
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <div className="overflow-x-auto">
      <ol className="bg-surface-default rounded-banner grid min-w-3xl grid-cols-7 overflow-hidden">
        {days.map((date) => {
          const out = absencesOn(absences, date);
          const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "short" }).format(date);
          const muted = date.getDay() === 0 || date.getDay() === 6;
          return (
            <li
              key={toDateKey(date)}
              className={cn(
                "border-surface-divider flex min-h-120 flex-col gap-2 border-l p-2 first:border-l-0",
                muted && "bg-surface-muted",
              )}
            >
              <div className="text-caption flex flex-col gap-1 px-1 pt-1 pb-2">
                <span className="text-text-primary">
                  {weekday} {formatDayMonth(date)}
                </span>
                <span className="text-text-secondary">
                  {dayStatus(date, out.length, holidays.get(toDateKey(date)))}
                </span>
              </div>
              {out.map((absence) => {
                const employee = people.get(absence.employeeId);
                if (!employee) return null;
                return (
                  <Popover key={absence.id}>
                    <PopoverTrigger
                      className={cn(
                        "border-border hover:bg-surface-control flex flex-col items-start gap-1.5 rounded-lg border p-2 text-left",
                        absence.pending && "border-dashed",
                      )}
                    >
                      <span className="text-body text-text-primary flex items-center gap-2">
                        <PersonAvatar name={employee.name} className="size-7" />
                        {employee.name.split(" ")[0]}
                      </span>
                      <span className="text-caption text-text-secondary">{employee.team}</span>
                      <Pill tone={TYPE_TONE[absence.type]} className="max-w-full truncate">
                        {absencePillLabel(absence)}
                      </Pill>
                    </PopoverTrigger>
                    <PopoverContent className={DETAIL_POPOVER_CLASS}>
                      <AbsenceDetail
                        absence={absence}
                        employee={employee}
                        approverName={calendar.approverName}
                      />
                    </PopoverContent>
                  </Popover>
                );
              })}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
