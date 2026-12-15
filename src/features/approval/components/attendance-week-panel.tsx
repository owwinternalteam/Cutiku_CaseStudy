import { CalendarDays, ChartBarBig, FileChartColumn } from "lucide-react";
import { Panel } from "@/components/shared/panel";
import { PanelMenu } from "@/components/shared/panel-menu";
import { cn } from "@/lib/utils";
import type { AttendanceDay } from "../types";

const BAR_TONE: Record<AttendanceDay["tone"], string> = {
  present: "bg-linear-to-r from-chart-present/5 to-chart-present",
  late: "bg-linear-to-r from-chart-late/5 to-chart-late",
  absent: "bg-linear-to-r from-chart-absent/5 to-chart-absent",
};

const AXIS = ["0%", "20%", "40%", "60%", "80%", "100%"];

/** Panel grafik batang kehadiran per hari minggu ini. */
export function AttendanceWeekPanel({ days }: { days: AttendanceDay[] }) {
  return (
    <Panel
      title="Attendance this week"
      icon={ChartBarBig}
      actions={
        <PanelMenu
          items={[
            { label: "View reports", href: "/admin/rekap", icon: <FileChartColumn /> },
            { label: "Open calendar", href: "/admin/kalender", icon: <CalendarDays /> },
          ]}
        />
      }
    >
      <div className="flex flex-col gap-5">
        <ul className="flex flex-col gap-1">
          {days.map((day) => (
            <li
              key={day.day}
              className="group/row hover:bg-surface-muted flex items-center gap-2 rounded-sm py-1.5 pl-2 transition-colors duration-200"
            >
              <span className="text-body text-text-secondary group-hover/row:text-text-primary w-6 transition-colors">
                {day.label}
              </span>
              <div className="relative h-3.5 flex-1">
                <div
                  role="meter"
                  aria-valuenow={day.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Attendance ${day.percent}%`}
                  className={cn("shadow-bar h-full rounded-xs", BAR_TONE[day.tone])}
                  style={{ width: `${day.percent}%` }}
                />
                {/* Angka persen muncul saat baris di-hover */}
                <span
                  aria-hidden
                  style={{ left: `${day.percent}%` }}
                  className={cn(
                    "bg-primary text-primary-foreground text-caption pointer-events-none absolute top-1/2 rounded-xs px-2 py-0.5 opacity-0 transition-opacity duration-200 group-hover/row:opacity-100",
                    day.percent > 80
                      ? "-translate-x-[calc(100%+0.25rem)] -translate-y-1/2"
                      : "translate-x-1 -translate-y-1/2",
                  )}
                >
                  {day.percent}%
                </span>
              </div>
            </li>
          ))}
        </ul>
        <div className="border-border flex flex-col gap-3 border-t pt-3">
          <div className="text-caption text-text-secondary flex justify-between pl-10">
            {AXIS.map((tick) => (
              <span key={tick}>{tick}</span>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}
