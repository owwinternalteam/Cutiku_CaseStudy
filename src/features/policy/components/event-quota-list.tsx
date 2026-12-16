import {
  Baby,
  CalendarHeart,
  Flower2,
  Heart,
  HeartHandshake,
  House,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useFieldArray, type UseFormReturn } from "react-hook-form";
import type { LeaveTypeFormValues } from "../schema";
import { TONE_ORDER, ToneIconBox } from "@/components/shared/tone-icon-box";

const EVENT_ICON: Partial<Record<string, LucideIcon>> = {
  "own-marriage": Heart,
  "child-marriage": HeartHandshake,
  "child-circumcision": Sparkles,
  "wife-birth": Baby,
  "family-death": Flower2,
  "household-death": House,
};

/** Daftar kuota per peristiwa (cuti khusus): nama peristiwa dan jumlah hari. */
export function EventQuotaList({ form }: { form: UseFormReturn<LeaveTypeFormValues> }) {
  const { fields, append } = useFieldArray({ control: form.control, name: "events" });
  const eventErrors = form.formState.errors.events;
  const rowError = Array.isArray(eventErrors)
    ? eventErrors.map((e) => e?.name?.message ?? e?.days?.message).find(Boolean)
    : undefined;
  const firstError = rowError ?? eventErrors?.root?.message ?? eventErrors?.message;

  return (
    <section aria-labelledby="quota-per-event" className="flex flex-col gap-2">
      <header className="flex items-center justify-between gap-2">
        <h3 id="quota-per-event" className="text-body text-text-primary">
          Quota per event
        </h3>
        <button
          type="button"
          onClick={() => append({ id: crypto.randomUUID(), name: "", days: 1 })}
          className="text-caption text-text-primary focus-visible:ring-ring rounded-xs hover:underline focus-visible:ring-2 focus-visible:outline-none"
        >
          + Add event
        </button>
      </header>
      <ul className="border-border rounded-sm border">
        {fields.map((field, index) => {
          const days = form.watch(`events.${index}.days`);
          return (
            <li
              key={field.id}
              className="border-border flex items-center gap-3 border-b px-4 py-3 last:border-b-0"
            >
              <ToneIconBox
                icon={EVENT_ICON[field.id] ?? CalendarHeart}
                tone={TONE_ORDER[(index + 1) % TONE_ORDER.length] ?? "violet"}
                size="md"
              />
              <input
                aria-label="Event name"
                placeholder="Event name"
                {...form.register(`events.${index}.name`)}
                className="text-body text-text-primary placeholder:text-text-placeholder min-w-0 flex-1 bg-transparent outline-none"
              />
              <label className="border-border text-caption text-text-primary flex items-center gap-1 rounded-sm border px-2 py-1">
                <input
                  type="number"
                  min={1}
                  aria-label="Days"
                  {...form.register(`events.${index}.days`, { valueAsNumber: true })}
                  className="w-5 [appearance:textfield] bg-transparent text-right outline-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                {days === 1 ? "day" : "days"}
              </label>
            </li>
          );
        })}
      </ul>
      {firstError ? (
        <p role="alert" className="text-caption text-surface-danger">
          {firstError}
        </p>
      ) : null}
    </section>
  );
}
