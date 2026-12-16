import { CalendarCheck, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { SquareButton } from "@/components/shared/square-button";
import { addMonths } from "@/lib/calendar";
import { type CalendarView, toMonthParam } from "../team-calendar-view";
import { CalendarViewTabs } from "./calendar-view-tabs";

type CalendarToolbarProps = { month: Date; view: CalendarView };

function monthHref(month: Date | undefined, view: CalendarView) {
  const params = new URLSearchParams();
  if (month) params.set("month", toMonthParam(month));
  if (view === "list") params.set("view", view);
  const query = params.toString();
  return query ? `/kalender?${query}` : "/kalender";
}

/** Tab Grid/List, tombol Today, dan panah bulan sebelumnya/berikutnya (Figma 07). */
export function CalendarToolbar({ month, view }: CalendarToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <CalendarViewTabs value={view} />
      <Link
        href={monthHref(undefined, view)}
        className="bg-surface-control text-body-lg text-text-primary hover:bg-surface-muted focus-visible:ring-ring flex h-12 items-center gap-2 rounded-md px-4 transition-colors focus-visible:ring-2 focus-visible:outline-none"
      >
        <CalendarCheck className="text-icon-primary size-5" strokeWidth={2.25} aria-hidden />
        Today
      </Link>
      <SquareButton
        icon={ChevronLeft}
        label="Previous month"
        href={monthHref(addMonths(month, -1), view)}
      />
      <SquareButton
        icon={ChevronRight}
        label="Next month"
        href={monthHref(addMonths(month, 1), view)}
      />
    </div>
  );
}
