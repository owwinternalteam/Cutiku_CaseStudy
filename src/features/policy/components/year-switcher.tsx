import { ChevronLeft, ChevronRight } from "lucide-react";

const ARROW =
  "bg-surface-muted text-icon-primary focus-visible:ring-ring flex size-8 items-center justify-center rounded-full transition-colors hover:bg-surface-divider focus-visible:ring-2 focus-visible:outline-none";

type YearSwitcherProps = { year: number; onChange: (year: number) => void };

/** Pindah tahun dengan panah kiri/kanan (Figma 12 "Year switcher"). */
export function YearSwitcher({ year, onChange }: YearSwitcherProps) {
  return (
    <div className="rounded-control border-border bg-surface-default flex h-11 items-center gap-1 self-start border px-1">
      <button
        type="button"
        onClick={() => onChange(year - 1)}
        aria-label="Previous year"
        className={ARROW}
      >
        <ChevronLeft className="size-4" strokeWidth={2.25} aria-hidden />
      </button>
      <span aria-live="polite" className="text-body-lg text-text-primary w-14 text-center">
        {year}
      </span>
      <button
        type="button"
        onClick={() => onChange(year + 1)}
        aria-label="Next year"
        className={ARROW}
      >
        <ChevronRight className="size-4" strokeWidth={2.25} aria-hidden />
      </button>
    </div>
  );
}
