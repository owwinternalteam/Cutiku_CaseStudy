import { formatLongDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { EventChip, HolidayChip, type CalendarEvent, type CalendarHoliday } from "./calendar-chips";

type DayCellProps = {
  date: Date;
  /** Di luar bulan atau akhir pekan: tampil redup */
  muted: boolean;
  isToday: boolean;
  events: CalendarEvent[];
  holidays: CalendarHoliday[];
  maxVisible: number;
  busyThreshold: number;
};

/** Satu kotak hari: tanggal, jumlah yang off, libur, dan entri karyawan. */
export function DayCell({
  date,
  muted,
  isToday,
  events,
  holidays,
  maxVisible,
  busyThreshold,
}: DayCellProps) {
  const visible = events.slice(0, Math.max(0, maxVisible - holidays.length));
  const hidden = events.length - visible.length;

  return (
    <li
      className={cn(
        "rounded-control flex h-37 min-w-0 flex-col gap-1 overflow-hidden p-2.5",
        muted ? "bg-surface-control/50" : "bg-surface-control",
      )}
    >
      <div className="flex items-center justify-between">
        <span className="sr-only">{formatLongDate(date)}</span>
        <span
          aria-hidden
          className={cn(
            "text-body",
            muted && "text-text-placeholder",
            isToday &&
              "text-text-inverse flex size-6 items-center justify-center rounded-full bg-(image:--gradient-raised) font-medium",
          )}
        >
          {date.getDate()}
        </span>
        {events.length >= busyThreshold ? (
          <span className="text-caption text-text-secondary">{events.length} out</span>
        ) : null}
      </div>
      {holidays.map((holiday) => (
        <div key={holiday.name} className="flex flex-col gap-1">
          <HolidayChip name={holiday.name} />
          {holiday.note ? (
            <span className="text-caption text-text-secondary">{holiday.note}</span>
          ) : null}
        </div>
      ))}
      {visible.map((event) => (
        <EventChip key={event.id} event={event} />
      ))}
      {hidden > 0 ? <span className="text-caption text-text-secondary">+{hidden} more</span> : null}
    </li>
  );
}
