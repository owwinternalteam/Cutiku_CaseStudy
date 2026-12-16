"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { ChoiceChip } from "@/components/shared/choice-chip";
import { FormField } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDays } from "@/lib/format";
import { firstName } from "../employees";
import { adjustmentFormSchema, type AdjustmentFormValues } from "../schema";
import type { Employee } from "../types";

const MODES = [
  { value: "add", label: "Add days" },
  { value: "deduct", label: "Deduct days" },
] as const;

/** Angka hari yang sudah valid, atau null kalau isian masih kosong/salah */
function validDaysOf(days: unknown): number | null {
  return typeof days === "number" && days > 0 ? days : null;
}

type AdjustBalanceCardProps = {
  employee: Employee;
  onAdjust: (values: AdjustmentFormValues) => void;
};

/** Koreksi saldo di luar pengajuan, alasan wajib karena karyawan melihatnya (Figma 13b, 13i, A-12). */
export function AdjustBalanceCard({ employee, onAdjust }: AdjustBalanceCardProps) {
  const name = firstName(employee.name);
  const available = employee.balance.available;
  const form = useForm<AdjustmentFormValues>({
    resolver: zodResolver(adjustmentFormSchema(name, available)),
    defaultValues: { mode: "deduct", reason: "" },
  });
  const { errors } = form.formState;
  const [mode, days] = useWatch({ control: form.control, name: ["mode", "days"] });
  const validDays = validDaysOf(days);
  const adding = mode === "add";
  const after = validDays === null ? null : available + (adding ? validDays : -validDays);
  const verb = adding ? "Add" : "Deduct";
  const submitLabel = validDays === null ? `${verb} days` : `${verb} ${formatDays(validDays)}`;

  const submit = form.handleSubmit((values) => {
    onAdjust(values);
    form.reset({ mode: values.mode, reason: "" });
  });

  return (
    <form
      noValidate
      onSubmit={submit}
      aria-label="Adjust leave balance"
      className="border-border flex flex-col gap-4 rounded-md border p-4"
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-body text-text-primary">Adjust leave balance</h3>
          <p className="text-caption text-text-secondary">Available now: {formatDays(available)}</p>
        </div>
        <p className="text-caption text-text-secondary">
          Add or deduct days outside a leave request, e.g. a day absent without a request, or extra
          days given as compensation.
        </p>
      </div>
      <div role="group" aria-label="Adjustment" className="flex gap-2">
        {MODES.map((option) => (
          <ChoiceChip
            key={option.value}
            selected={mode === option.value}
            aria-pressed={mode === option.value}
            onClick={() =>
              form.setValue("mode", option.value, { shouldValidate: validDays !== null })
            }
          >
            {option.label}
          </ChoiceChip>
        ))}
      </div>
      <FormField
        label={`Days to ${verb.toLowerCase()}`}
        htmlFor="adjust-days"
        error={errors.days?.message}
      >
        <Input
          id="adjust-days"
          type="number"
          min={0.5}
          step={0.5}
          placeholder="e.g. 2 days"
          className="bg-surface-default text-body rounded-sm px-3"
          aria-invalid={errors.days ? true : undefined}
          {...form.register("days", { valueAsNumber: true })}
        />
      </FormField>
      <FormField
        label={`Reason (${name} will see this)`}
        htmlFor="adjust-reason"
        hint={`${name} gets a notification and a popup with this reason.`}
        error={errors.reason?.message}
      >
        <Input
          id="adjust-reason"
          placeholder="e.g. Absent on 1 Dec without a leave request"
          className="bg-surface-default text-body rounded-sm px-3"
          aria-invalid={errors.reason ? true : undefined}
          {...form.register("reason")}
        />
      </FormField>
      <footer className="flex items-center justify-end gap-3">
        {after !== null ? (
          <p className="text-caption text-text-secondary">
            Balance after: {available} → {formatDays(after)}
          </p>
        ) : null}
        <Button type="submit" size="sm" variant={adding ? "primary" : "danger"}>
          {submitLabel}
        </Button>
      </footer>
    </form>
  );
}
