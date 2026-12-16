"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { addDays, addMonths, getMonthGrid, isBeforeDay, toDateKey } from "@/lib/calendar";
import { formatMonthYear } from "@/lib/format";
import { DayButton } from "./day-button";

export type CalendarMarks = {
  /** Libur nasional dan cuti bersama: ditandai merah */
  holidays?: Date[];
  /** Hari ada rekan tim yang off: ditandai titik */
  teamOff?: Date[];
  /** Hari sebelum tanggal ini tidak bisa dipilih */
  minDate?: Date;
};

type MonthCalendarProps = CalendarMarks & {
  selected?: Date;
  onSelect: (date: Date) => void;
};

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const ARROW_STEP: Record<string, number> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -7,
  ArrowDown: 7,
};
const NAV_BUTTON =
  "text-icon-secondary hover:bg-surface-muted flex size-8 items-center justify-center rounded-sm";

/** Kalender satu bulan di dalam popover pemilih tanggal (Figma 04f). Panah keyboard pindah hari. */
export function MonthCalendar({
  selected,
  onSelect,
  holidays = [],
  teamOff = [],
  minDate,
}: MonthCalendarProps) {
  const [focused, setFocused] = useState(() => selected ?? minDate ?? new Date());
  const gridRef = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);
  const holidayKeys = new Set(holidays.map(toDateKey));
  const teamOffKeys = new Set(teamOff.map(toDateKey));

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    gridRef.current?.querySelector<HTMLElement>(`[data-date="${toDateKey(focused)}"]`)?.focus();
  }, [focused]);

  function handleKeyDown(event: KeyboardEvent) {
    const step = ARROW_STEP[event.key];
    if (step === undefined) return;
    event.preventDefault();
    moveFocus.current = true;
    setFocused((date) => addDays(date, step));
  }

  const weeks = getMonthGrid(focused.getFullYear(), focused.getMonth());

  return (
    <div className="flex w-72 flex-col gap-3">
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          className={NAV_BUTTON}
          onClick={() => setFocused((d) => addMonths(d, -1))}
        >
          <ChevronLeft className="size-4" aria-hidden />
        </button>
        <p className="text-body-lg text-text-primary font-medium" aria-live="polite">
          {formatMonthYear(focused)}
        </p>
        <button
          type="button"
          aria-label="Next month"
          className={NAV_BUTTON}
          onClick={() => setFocused((d) => addMonths(d, 1))}
        >
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>

      <div
        ref={gridRef}
        role="grid"
        aria-label={formatMonthYear(focused)}
        onKeyDown={handleKeyDown}
        className="flex flex-col gap-1"
      >
        <div role="row" className="grid grid-cols-7">
          {WEEKDAYS.map((day) => (
            <span
              key={day}
              role="columnheader"
              className="text-caption text-text-placeholder text-center font-medium"
            >
              {day}
            </span>
          ))}
        </div>
        {weeks.map((week, index) => (
          <div key={index} role="row" className="grid grid-cols-7">
            {week.map((date, column) => {
              if (!date) return <span key={column} role="gridcell" />;
              const key = toDateKey(date);
              return (
                <DayButton
                  key={key}
                  date={date}
                  dateKey={key}
                  selected={selected ? key === toDateKey(selected) : false}
                  holiday={holidayKeys.has(key)}
                  teamOff={teamOffKeys.has(key)}
                  disabled={minDate ? isBeforeDay(date, minDate) : false}
                  focusable={key === toDateKey(focused)}
                  onSelect={onSelect}
                />
              );
            })}
          </div>
        ))}
      </div>

      <p className="text-caption text-text-secondary">
        • Dots = teammates off · Red = holiday / collective leave
      </p>
    </div>
  );
}
