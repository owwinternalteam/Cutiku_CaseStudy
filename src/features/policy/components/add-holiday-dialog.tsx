"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Wallet } from "lucide-react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { DateField } from "@/components/shared/date-range-picker";
import { Input } from "@/components/ui/input";
import { HOLIDAY_KINDS, HOLIDAY_KIND_LABEL } from "../holidays";
import { holidayFormSchema, type HolidayFormValues } from "../schema";
import { ChoiceChip } from "@/components/shared/choice-chip";
import { FieldError } from "@/components/shared/field-error";
import { FormDialog } from "@/components/shared/form-dialog";
import { FIELD_BOX, FormField } from "@/components/shared/form-field";
import { ToggleRow } from "./toggle-row";

type AddHolidayDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employeeCount: number;
  /** Tanggal yang sudah ada di daftar: ditolak dengan pesan error */
  isTaken: (date: Date) => boolean;
  onAdd: (values: HolidayFormValues) => void;
};

/** Dialog tambah tanggal libur nasional atau cuti bersama (Figma 12b). */
export function AddHolidayDialog({
  open,
  onOpenChange,
  employeeCount,
  isTaken,
  onAdd,
}: AddHolidayDialogProps) {
  const form = useForm<HolidayFormValues>({
    resolver: zodResolver(holidayFormSchema),
    defaultValues: { name: "", kind: "public_holiday", deductsAnnual: false },
  });
  const { errors } = form.formState;
  const kind = useWatch({ control: form.control, name: "kind" });

  function handleOpenChange(next: boolean) {
    if (!next) form.reset();
    onOpenChange(next);
  }

  const submit = form.handleSubmit((values) => {
    if (isTaken(values.date)) {
      form.setError("date", { message: "This date is already on the list." });
      return;
    }
    onAdd({ ...values, deductsAnnual: values.kind === "collective_leave" && values.deductsAnnual });
    handleOpenChange(false);
  });

  return (
    <FormDialog
      open={open}
      onOpenChange={handleOpenChange}
      title="Add date"
      description="Add a public holiday or collective leave date."
      descriptionHidden
      submitLabel="Add date"
      onSubmit={submit}
    >
      <div className="flex flex-col gap-2">
        <Controller
          control={form.control}
          name="date"
          render={({ field }) => (
            <DateField
              label="Date"
              className={`${FIELD_BOX} h-11`}
              {...(field.value ? { value: field.value } : {})}
              onChange={field.onChange}
            />
          )}
        />
        <FieldError message={errors.date?.message} />
      </div>

      <FormField label="Name" htmlFor="holiday-name" error={errors.name?.message}>
        <Input
          id="holiday-name"
          placeholder="e.g. New Year's Eve (company day off)"
          className={FIELD_BOX}
          aria-invalid={errors.name ? true : undefined}
          {...form.register("name")}
        />
      </FormField>

      <fieldset className="flex flex-col gap-2">
        <legend className="text-caption text-text-secondary mb-2">Type</legend>
        <div className="flex flex-wrap gap-2">
          {HOLIDAY_KINDS.map((value) => (
            <ChoiceChip
              key={value}
              selected={kind === value}
              aria-pressed={kind === value}
              onClick={() => form.setValue("kind", value)}
            >
              {HOLIDAY_KIND_LABEL[value]}
            </ChoiceChip>
          ))}
        </div>
      </fieldset>

      {kind === "collective_leave" ? (
        <Controller
          control={form.control}
          name="deductsAnnual"
          render={({ field }) => (
            <ToggleRow
              icon={Wallet}
              tone="violet"
              title="Deduct annual leave"
              description={`Immediately reduces the balance of all employees (${employeeCount} people, −1 day).`}
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
      ) : null}
    </FormDialog>
  );
}
