import { formatLongDate } from "@/lib/format";
import { cn } from "@/lib/utils";

type DayButtonProps = {
  date: Date;
  dateKey: string;
  selected: boolean;
  holiday: boolean;
  teamOff: boolean;
  disabled: boolean;
  /** Hanya satu hari yang bisa di-Tab (roving focus), sisanya lewat panah */
  focusable: boolean;
  onSelect: (date: Date) => void;
};

function dayTone({
  selected,
  holiday,
  disabled,
}: Pick<DayButtonProps, "selected" | "holiday" | "disabled">) {
  if (selected) return "bg-primary text-primary-foreground font-semibold";
  if (disabled) return "text-text-placeholder cursor-not-allowed";
  if (holiday) return "bg-surface-danger-tint text-destructive";
  return "text-text-primary hover:bg-surface-muted";
}

/** Satu sel hari di MonthCalendar: hitam kalau terpilih, merah kalau libur, titik kalau rekan off. */
export function DayButton({
  date,
  dateKey,
  selected,
  holiday,
  teamOff,
  disabled,
  focusable,
  onSelect,
}: DayButtonProps) {
  const label = [formatLongDate(date), holiday && "holiday", teamOff && "teammates off"]
    .filter(Boolean)
    .join(", ");
  return (
    <span role="gridcell" aria-selected={selected}>
      <button
        type="button"
        data-date={dateKey}
        tabIndex={focusable ? 0 : -1}
        aria-label={label}
        aria-disabled={disabled || undefined}
        onClick={() => !disabled && onSelect(date)}
        className={cn(
          "text-body relative flex h-9 w-full items-center justify-center rounded-sm transition-colors",
          dayTone({ selected, holiday, disabled }),
        )}
      >
        {date.getDate()}
        {teamOff ? (
          <span
            aria-hidden
            className={cn(
              "absolute bottom-1 size-1 rounded-full",
              selected ? "bg-primary-foreground" : "bg-text-secondary",
            )}
          />
        ) : null}
      </button>
    </span>
  );
}
