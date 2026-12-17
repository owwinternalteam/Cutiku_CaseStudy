"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { Pill } from "@/components/shared/pill";
import { toDateKey } from "@/lib/calendar";
import { formatDateRange, formatPercent, formatShortDate } from "@/lib/format";
import { dayOutSummary, TYPE_LABEL, TYPE_TONE } from "../company-calendar";
import type { CompanyAbsence, CompanyCalendar } from "../types";
import { AbsenceDetail } from "./absence-detail";

type DayOutListProps = {
  date: Date;
  today: Date;
  absences: CompanyAbsence[];
  calendar: CompanyCalendar;
  /** Tim yang sedang difilter, untuk "Marketing 4 of 8 (50%)" (Figma 10b) */
  team?: { name: string; size: number } | undefined;
};

/** Isi popover satu hari: siapa saja yang off, klik nama untuk detailnya (Figma 10b, 10c, 10m). */
export function DayOutList({ date, today, absences, calendar, team }: DayOutListProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const people = new Map(calendar.employees.map((e) => [e.id, e]));
  const open = absences.find((a) => a.id === openId);
  const openEmployee = open && people.get(open.employeeId);
  if (open && openEmployee) {
    return (
      <AbsenceDetail
        absence={open}
        employee={openEmployee}
        approverName={calendar.approverName}
        onBack={() => setOpenId(null)}
      />
    );
  }

  const isToday = toDateKey(date) === toDateKey(today);
  const share = team
    ? ` · ${team.name} ${absences.length} of ${team.size} (${formatPercent(absences.length, team.size)})`
    : "";
  return (
    <div className="flex w-80 flex-col gap-3">
      <div className="flex flex-col gap-1">
        <p className="text-body-lg text-text-primary font-medium">
          {formatShortDate(date)}
          {isToday ? " (Today)" : ""}
        </p>
        <p className="text-caption text-text-secondary">
          {dayOutSummary(absences)}
          {share}
        </p>
      </div>
      <ul className="flex max-h-80 flex-col gap-1 overflow-y-auto">
        {absences.map((absence) => {
          const employee = people.get(absence.employeeId);
          if (!employee) return null;
          return (
            <li key={absence.id}>
              <button
                type="button"
                onClick={() => setOpenId(absence.id)}
                className="hover:bg-surface-control flex w-full items-center gap-3 rounded-md p-1.5 text-left"
              >
                <PersonAvatar name={employee.name} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-body text-text-primary truncate">{employee.name}</span>
                  <span className="text-caption text-text-secondary truncate">
                    {employee.team} · {formatDateRange(absence.start, absence.end)}
                  </span>
                </span>
                <Pill tone={absence.pending ? "pending" : TYPE_TONE[absence.type]}>
                  {absence.pending ? "Pending" : TYPE_LABEL[absence.type]}
                </Pill>
              </button>
            </li>
          );
        })}
      </ul>
      {absences.some((a) => a.pending) ? (
        <Link
          href="/admin/antrian"
          className="text-body text-text-primary flex items-center gap-0.5 self-end font-medium hover:underline"
        >
          Open in approvals
          <ChevronRight className="size-4" aria-hidden />
        </Link>
      ) : null}
    </div>
  );
}
