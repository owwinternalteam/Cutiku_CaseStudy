import type { ReactNode } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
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
  /** Isi popover saat sel diklik (misalnya daftar yang off). Tanpa ini sel tidak bisa diklik. */
  detail?: ReactNode;
  /** Gaya dan sisi popover, kalau isinya punya ukuran sendiri */
  detailClassName?: string | undefined;
  detailSide?: "bottom" | "right" | undefined;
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
  detail,
  detailClassName,
  detailSide = "bottom",
}: DayCellProps) {
  const visible = events.slice(0, Math.max(0, maxVisible - holidays.length));
  const hidden = events.length - visible.length;

  const cellClass = cn(
    "rounded-control flex h-37 w-full min-w-0 flex-col gap-1 overflow-hidden p-2.5 text-left",
    muted ? "bg-surface-control/50" : "bg-surface-control",
  );
  const content = (
    <>
      <span className="flex items-center justify-between">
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
      </span>
      {holidays.map((holiday) => (
        <span key={holiday.name} className="flex flex-col gap-1">
          <HolidayChip name={holiday.name} />
          {holiday.note ? (
            <span className="text-caption text-text-secondary">{holiday.note}</span>
          ) : null}
        </span>
      ))}
      {visible.map((event) => (
        <EventChip key={event.id} event={event} />
      ))}
      {hidden > 0 ? <span className="text-caption text-text-secondary">+{hidden} more</span> : null}
    </>
  );

  if (!detail) return <li className={cellClass}>{content}</li>;
  return (
    <li className="min-w-0">
      <Popover>
        <PopoverTrigger
          className={cn(
            cellClass,
            "hover:bg-surface-muted focus-visible:ring-ring cursor-pointer transition-colors focus-visible:ring-2 focus-visible:outline-none",
          )}
        >
          {content}
        </PopoverTrigger>
        <PopoverContent
          align="center"
          side={detailSide}
          className={cn("shadow-bar w-72", detailClassName)}
        >
          {detail}
        </PopoverContent>
      </Popover>
    </li>
  );
}
