import type { ReactNode } from "react";
import { addDays, getMonthGrid, toDateKey } from "@/lib/calendar";
import { formatMonthYear } from "@/lib/format";
import type { CalendarEvent, CalendarHoliday } from "./calendar-chips";
import { CalendarLegend } from "./calendar-legend";
import { DayCell } from "./day-cell";
import { MonthSlide } from "./month-slide";

type CalendarMonthProps = {
  /** Tanggal berapa saja di bulan yang ditampilkan */
  month: Date;
  events: CalendarEvent[];
  holidays?: CalendarHoliday[];
  today?: Date;
  /** Keterangan di kanan legenda */
  note?: string;
  /** Maksimal entri per sel sebelum jadi "+N more" */
  maxVisible?: number;
  /** Mulai jumlah ini, sel menampilkan "N out" */
  busyThreshold?: number;
  /** Isi popover untuk hari yang punya entri; sel hari itu jadi bisa diklik */
  renderDayDetail?: (date: Date) => ReactNode;
  /** Gaya dan sisi popover hari, kalau isinya punya ukuran sendiri (kalender perusahaan, Figma 10b) */
  detailClassName?: string;
  detailSide?: "bottom" | "right";
};

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function groupByDay<T extends { date: Date }>(items: T[]): Map<string, T[]> {
  const map = new Map<string, T[]>();
  for (const item of items) {
    const key = toDateKey(item.date);
    map.set(key, [...(map.get(key) ?? []), item]);
  }
  return map;
}

/** Kalender bulanan berisi entri cuti/telat/WFH dan libur (Figma 07 kalender tim). */
export function CalendarMonth({
  month,
  events,
  holidays = [],
  today = new Date(),
  note,
  maxVisible = 3,
  busyThreshold = 3,
  renderDayDetail,
  detailClassName,
  detailSide,
}: CalendarMonthProps) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const gridStart = addDays(first, -((first.getDay() + 6) % 7));
  const weeks = getMonthGrid(first.getFullYear(), first.getMonth());
  const eventsByDay = groupByDay(events);
  const holidaysByDay = groupByDay(holidays);
  const todayKey = toDateKey(today);

  return (
    <section aria-label={formatMonthYear(first)} className="flex flex-col gap-4">
      <CalendarLegend note={note} />
      <div className="overflow-x-auto">
        <div className="flex min-w-3xl flex-col gap-1">
          <div aria-hidden className="grid grid-cols-7 gap-1">
            {WEEKDAYS.map((day) => (
              <span key={day} className="text-caption text-text-secondary px-3 py-1">
                {day}
              </span>
            ))}
          </div>
          <MonthSlide monthIndex={first.getFullYear() * 12 + first.getMonth()}>
            <ol className="grid grid-cols-7 gap-1">
              {weeks.flatMap((week, w) =>
                week.map((cell, d) => {
                  const date = cell ?? addDays(gridStart, w * 7 + d);
                  const key = toDateKey(date);
                  const dayEvents = cell ? (eventsByDay.get(key) ?? []) : [];
                  return (
                    <DayCell
                      key={key}
                      date={date}
                      muted={cell === null || d >= 5}
                      isToday={key === todayKey}
                      events={dayEvents}
                      holidays={cell ? (holidaysByDay.get(key) ?? []) : []}
                      maxVisible={maxVisible}
                      busyThreshold={busyThreshold}
                      detail={dayEvents.length > 0 ? renderDayDetail?.(date) : undefined}
                      detailClassName={detailClassName}
                      detailSide={detailSide}
                    />
                  );
                }),
              )}
            </ol>
          </MonthSlide>
        </div>
      </div>
    </section>
  );
}
