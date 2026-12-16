import { DURATION_UNIT_LABEL } from "../constants";
import type { DurationUnit } from "../types";
import { ChoiceChip } from "@/components/shared/choice-chip";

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
      {UNITS.map((unit) => (
        <ChoiceChip
          key={unit}
          selected={value.includes(unit)}
          aria-pressed={value.includes(unit)}
          onClick={() => toggle(unit)}
        >
          {DURATION_UNIT_LABEL[unit]}
        </ChoiceChip>
      ))}
    </div>
  );
}
