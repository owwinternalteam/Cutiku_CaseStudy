import { cn } from "@/lib/utils";
import { DURATION_UNIT_LABEL } from "../constants";
import type { DurationUnit } from "../types";

const UNITS = Object.keys(DURATION_UNIT_LABEL) as DurationUnit[];

type UnitChipsProps = {
  value: DurationUnit[];
  onChange: (value: DurationUnit[]) => void;
  labelledBy: string;
};

/** Pilihan satuan durasi yang boleh dipakai karyawan. Bisa pilih lebih dari satu. */
export function UnitChips({ value, onChange, labelledBy }: UnitChipsProps) {
  const toggle = (unit: DurationUnit) =>
    onChange(value.includes(unit) ? value.filter((u) => u !== unit) : [...value, unit]);

  return (
    <div role="group" aria-labelledby={labelledBy} className="flex flex-wrap gap-2">
      {UNITS.map((unit) => {
        const selected = value.includes(unit);
        return (
          <button
            key={unit}
            type="button"
            aria-pressed={selected}
            onClick={() => toggle(unit)}
            className={cn(
              "text-caption focus-visible:ring-ring rounded-full px-3.5 py-2 transition-colors focus-visible:ring-2 focus-visible:outline-none",
              selected
                ? "text-text-inverse shadow-raised bg-(image:--gradient-raised)"
                : "border-border bg-surface-default text-text-primary border",
            )}
          >
            {DURATION_UNIT_LABEL[unit]}
          </button>
        );
      })}
    </div>
  );
}
