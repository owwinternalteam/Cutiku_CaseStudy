import { Input } from "@/components/ui/input";
import type { AllowanceValue } from "../schema";
import { ChoiceChip } from "@/components/shared/choice-chip";

const OPTIONS: { kind: AllowanceValue["kind"]; label: string }[] = [
  { kind: "none", label: "No limit" },
  { kind: "days_per_year", label: "Days per year" },
  { kind: "per_event", label: "Quota per event" },
];

/** Nilai awal tiap pilihan. Jatah per tahun mulai dari 12 hari, seperti cuti tahunan. */
function defaultFor(kind: AllowanceValue["kind"]): AllowanceValue {
  return kind === "days_per_year" ? { kind, days: 12 } : { kind };
}

type AllowanceFieldProps = {
  value: AllowanceValue;
  onChange: (value: AllowanceValue) => void;
  error?: string;
};

/** Jatah jenis cuti baru: tanpa batas, hari per tahun, atau kuota per peristiwa. */
export function AllowanceField({ value, onChange, error }: AllowanceFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <p id="leave-type-allowance" className="text-caption text-text-primary">
        Allowance
      </p>
      <div
        role="radiogroup"
        aria-labelledby="leave-type-allowance"
        className="flex flex-wrap gap-2"
      >
        {OPTIONS.map((option) => (
          <ChoiceChip
            key={option.kind}
            role="radio"
            selected={value.kind === option.kind}
            aria-checked={value.kind === option.kind}
            onClick={() => onChange(defaultFor(option.kind))}
          >
            {option.label}
          </ChoiceChip>
        ))}
      </div>
      {value.kind === "days_per_year" ? (
        <label className="text-caption text-text-secondary flex items-center gap-2">
          <Input
            type="number"
            min={1}
            aria-label="Days per year"
            aria-invalid={error ? true : undefined}
            value={Number.isNaN(value.days) ? "" : value.days}
            onChange={(event) =>
              onChange({ kind: "days_per_year", days: event.target.valueAsNumber })
            }
            className="bg-surface-default text-body w-24 rounded-sm px-3"
          />
          days per year
        </label>
      ) : null}
      {error ? (
        <p role="alert" className="text-caption text-surface-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
