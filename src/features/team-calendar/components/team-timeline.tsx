import type { CSSProperties } from "react";
import { Pill } from "@/components/shared/pill";
import { cn } from "@/lib/utils";
import {
  ABSENCE_LABEL,
  ABSENCE_LETTER,
  ABSENCE_TONE,
  buildTimelineSegments,
} from "../team-calendar-view";
import type { TeamCalendar } from "../types";

type TeamTimelineProps = {
  calendar: TeamCalendar;
  month: Date;
  today: Date;
  /** Judul kolom nama: "Team member" (K-09) atau "Employee" (kalender admin A-06) */
  nameLabel?: string;
};

const NAME_COLUMN = "w-40 shrink-0 sm:w-50";

/** Tampilan List: satu baris per anggota, batang per pengajuan sepanjang bulan (Figma 07b). */
export function TeamTimeline({
  calendar,
  month,
  today,
  nameLabel = "Team member",
}: TeamTimelineProps) {
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const columns: CSSProperties = { gridTemplateColumns: `repeat(${daysInMonth}, minmax(0, 1fr))` };
  const todayDay =
    today.getFullYear() === month.getFullYear() && today.getMonth() === month.getMonth()
      ? today.getDate()
      : undefined;

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-4xl border-separate border-spacing-0">
        <thead>
          <tr>
            <th scope="col" className="bg-surface-control rounded-l-control sticky left-0 z-10 p-0">
              <span
                className={cn(
                  NAME_COLUMN,
                  "text-body text-text-secondary block px-4 py-3 text-left font-normal",
                )}
              >
                {nameLabel}
              </span>
            </th>
            <th scope="col" className="bg-surface-control rounded-r-control px-2 py-3">
              <span className="sr-only">Days</span>
              <span aria-hidden className="text-caption text-text-secondary grid" style={columns}>
                {days.map((day) => (
                  <span
                    key={day}
                    className={cn(
                      "text-center",
                      day === todayDay &&
                        "bg-(image:--gradient-kind-annual) bg-clip-text font-semibold text-transparent",
                    )}
                  >
                    {day}
                  </span>
                ))}
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {calendar.members.map((member) => {
            const segments = buildTimelineSegments(calendar.absences, member.id, month);
            return (
              <tr key={member.id}>
                <th
                  scope="row"
                  className="border-surface-divider bg-card sticky left-0 z-10 border-b p-0 text-left font-normal"
                >
                  <span className={cn(NAME_COLUMN, "flex flex-col px-4 py-3")}>
                    <span className="text-body text-text-primary truncate font-medium">
                      {member.name}
                    </span>
                    <span className="text-caption text-text-secondary">{member.subtitle}</span>
                  </span>
                </th>
                <td className="border-surface-divider border-b px-2 py-3">
                  <ul
                    className="bg-surface-control grid h-7 items-center rounded-full"
                    style={columns}
                  >
                    {segments.map((segment) => (
                      <li
                        key={segment.id}
                        className="flex px-0.5"
                        style={{ gridColumn: `${segment.startDay} / span ${segment.span}` }}
                      >
                        <Pill
                          tone={segment.pending ? "pending" : ABSENCE_TONE[segment.type]}
                          className="w-full justify-center rounded-md py-0.5 font-medium"
                        >
                          <span aria-hidden>{ABSENCE_LETTER[segment.type]}</span>
                          <span className="sr-only">
                            {ABSENCE_LABEL[segment.type]}, {segment.startDay}
                            {segment.span > 1 ? `–${segment.startDay + segment.span - 1}` : ""}
                            {segment.pending ? " (pending)" : ""}
                          </span>
                        </Pill>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
