import { ListVideo } from "lucide-react";
import { Panel } from "@/components/shared/panel";
import { formatShortDate } from "@/lib/format";
import type { UpcomingHoliday } from "../types";

/** Panel "Upcoming holidays" di beranda karyawan (K-01). */
export function UpcomingHolidaysPanel({ holidays }: { holidays: UpcomingHoliday[] }) {
  return (
    <Panel title="Upcoming holidays" icon={ListVideo}>
      {holidays.length === 0 ? (
        <p className="text-body text-text-secondary px-3 py-6 text-center">
          No public holidays coming up.
        </p>
      ) : (
        <ul className="flex flex-col">
          {holidays.map((holiday) => (
            <li
              key={holiday.id}
              className="border-border flex items-center justify-between gap-3 border-b px-3 py-2.5 last:border-b-0"
            >
              <span className="text-body text-text-primary truncate font-medium">
                {holiday.name}
              </span>
              <time
                dateTime={holiday.date.toISOString()}
                className="text-caption text-text-secondary shrink-0"
              >
                {formatShortDate(holiday.date)}
              </time>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
