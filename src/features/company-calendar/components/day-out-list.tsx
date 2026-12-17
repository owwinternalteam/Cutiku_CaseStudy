"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { Pill } from "@/components/shared/pill";
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover";
import { toDateKey } from "@/lib/calendar";
import { formatDayRange, formatPercent, formatShortDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { dayOutSummary, TYPE_LABEL, TYPE_TONE } from "../company-calendar";
import type { CompanyAbsence, CompanyCalendar } from "../types";
import { AbsenceDetail, DETAIL_POPOVER_CLASS } from "./absence-detail";
import { PopoverCloseButton } from "./popover-close-button";

/** Kelas popover hari di kalender bulanan (Figma 10b: 380px, padding 12, radius 20, tanpa garis) */
export const DAY_POPOVER_CLASS = "w-95 rounded-md border-0 p-3 shadow-popover";

type DayOutListProps = {
  date: Date;
  today: Date;
  absences: CompanyAbsence[];
  calendar: CompanyCalendar;
  /** Tim yang sedang difilter, untuk "Marketing 4 of 8 (50%)" (Figma 10b) */
  team?: { name: string; size: number } | undefined;
};

/**
 * Isi popover satu hari: siapa saja yang off (Figma 10b, 10c). Klik nama membuka detailnya
 * di popover kedua di sebelah kanan, baris yang dipilih disorot (Figma 10m).
 */
export function DayOutList({ date, today, absences, calendar, team }: DayOutListProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const people = new Map(calendar.employees.map((e) => [e.id, e]));
  const open = absences.find((a) => a.id === openId);
  const openEmployee = open ? people.get(open.employeeId) : undefined;

  const isToday = toDateKey(date) === toDateKey(today);
  const share = team
    ? ` · ${team.name} ${absences.length} of ${team.size} (${formatPercent(absences.length, team.size)})`
    : "";
  return (
    <div className="relative flex flex-col gap-3">
      <header className="flex items-start justify-between gap-3 px-4">
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="text-heading text-text-primary">
            {formatShortDate(date)}
            {isToday ? " (Today)" : ""}
          </p>
          <p className="text-caption text-text-secondary">
            {dayOutSummary(absences)}
            {share}
          </p>
        </div>
        <PopoverCloseButton />
      </header>
      <ul className="flex max-h-80 flex-col overflow-y-auto">
        {absences.map((absence, index) => {
          const employee = people.get(absence.employeeId);
          if (!employee) return null;
          const selected = absence.id === openId;
          // Baris terpilih: garisnya dan garis baris di atasnya disembunyikan
          const nextSelected = absences[index + 1]?.id === openId;
          return (
            <li key={absence.id}>
              <button
                type="button"
                aria-expanded={selected}
                onClick={() => setOpenId(absence.id)}
                className={cn(
                  "group/row flex w-full items-center gap-3 rounded-sm px-3 text-left transition-colors",
                  selected
                    ? "bg-surface-info-subtle ring-surface-info ring-1 ring-inset"
                    : "hover:bg-surface-control",
                )}
              >
                <PersonAvatar name={employee.name} className="rounded-full" />
                <span
                  className={cn(
                    "flex min-w-0 flex-1 items-center gap-3 py-3",
                    index < absences.length - 1 &&
                      "border-border border-b group-hover/row:border-transparent [li:has(+li:hover)_&]:border-transparent",
                    (selected || nextSelected) && "border-transparent",
                  )}
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-body text-text-primary truncate">{employee.name}</span>
                    <span className="text-caption text-text-secondary truncate">
                      {employee.team} · {formatDayRange(absence.start, absence.end)}
                      {absence.pending ? " · pending" : ""}
                    </span>
                  </span>
                  {/* Belum diputuskan: label oranye "Pending" seperti di antrian approval (Figma 10b) */}
                  <Pill tone={absence.pending ? "late" : TYPE_TONE[absence.type]}>
                    {absence.pending ? "Pending" : TYPE_LABEL[absence.type]}
                  </Pill>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {absences.some((a) => a.pending) ? (
        <Link
          href="/admin/antrian"
          className="text-body text-text-primary flex items-center gap-1 self-start px-4 underline-offset-2 hover:underline"
        >
          <Plus className="size-4" aria-hidden />
          Open in approvals ›
        </Link>
      ) : null}
      {/* Detail di popover kedua, menempel ke sisi kanan popover hari (-inset-3 = padding popover) */}
      <Popover
        open={openEmployee !== undefined}
        onOpenChange={(next) => {
          if (!next) setOpenId(null);
        }}
      >
        <PopoverAnchor className="pointer-events-none absolute -inset-3" />
        <PopoverContent side="right" align="start" sideOffset={20} className={DETAIL_POPOVER_CLASS}>
          {open && openEmployee ? (
            <AbsenceDetail
              absence={open}
              employee={openEmployee}
              approverName={calendar.approverName}
            />
          ) : null}
        </PopoverContent>
      </Popover>
    </div>
  );
}
