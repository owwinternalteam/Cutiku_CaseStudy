import { Pill } from "@/components/shared/pill";
import { formatPercent, formatWeekdayDate } from "@/lib/format";
import { ABSENCE_LABEL, ABSENCE_TONE, type DayAbsence } from "../team-calendar-view";

type DayOutDetailProps = { date: Date; absences: DayAbsence[]; teamSize: number };

/** Isi popover satu hari: siapa saja yang off dan porsinya dari tim (Figma 07c). */
export function DayOutDetail({ date, absences, teamSize }: DayOutDetailProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <p className="text-body-lg text-text-primary font-medium">{formatWeekdayDate(date)}</p>
        <p className="text-caption text-text-secondary">
          {absences.length} {absences.length === 1 ? "teammate" : "teammates"} out (
          {formatPercent(absences.length, teamSize)} of team)
        </p>
      </div>
      <ul className="flex flex-col gap-2">
        {absences.map((absence) => (
          <li key={absence.id} className="flex items-center justify-between gap-3">
            <span className="text-body text-text-primary truncate">{absence.name}</span>
            <Pill tone={absence.pending ? "pending" : ABSENCE_TONE[absence.type]}>
              {ABSENCE_LABEL[absence.type]}
              {absence.pending ? <span className="sr-only"> (pending)</span> : null}
            </Pill>
          </li>
        ))}
      </ul>
    </div>
  );
}
