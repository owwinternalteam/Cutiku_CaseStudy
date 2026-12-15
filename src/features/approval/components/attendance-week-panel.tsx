import { ChartBarBig, Ellipsis } from "lucide-react";
import { Panel } from "@/components/shared/panel";
import { SquareButton } from "@/components/shared/square-button";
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
      actions={<SquareButton icon={Ellipsis} label="More options" />}
    >
      <div className="flex flex-col gap-5">
        <ul className="flex flex-col gap-4 pl-2">
          {days.map((day) => (
            <li key={day.day} className="flex items-center gap-2">
              <span className="text-body text-text-secondary w-6">{day.label}</span>
              <div className="h-3.5 flex-1">
                <div
                  role="meter"
                  aria-valuenow={day.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Attendance ${day.percent}%`}
                  className={cn("shadow-bar h-full rounded-xs", BAR_TONE[day.tone])}
                  style={{ width: `${day.percent}%` }}
                />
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
