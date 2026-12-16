"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Wallet, X } from "lucide-react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { DateField } from "@/components/shared/date-range-picker";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { HOLIDAY_KINDS, HOLIDAY_KIND_LABEL } from "../holidays";
import { holidayFormSchema, type HolidayFormValues } from "../schema";
import { Chip } from "./chip";
import { FieldError } from "./field-error";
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
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent>
        <form noValidate onSubmit={submit} className="flex flex-col gap-5">
          <header className="flex items-center justify-between gap-3">
            <AlertDialogTitle className="text-number">Add date</AlertDialogTitle>
            <AlertDialogCancel
              aria-label="Close"
              className="bg-surface-muted text-icon-primary focus-visible:ring-ring flex size-8 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:outline-none"
            >
              <X className="size-4" strokeWidth={2.25} />
            </AlertDialogCancel>
          </header>
          <AlertDialogDescription className="sr-only">
            Add a public holiday or collective leave date.
          </AlertDialogDescription>

          <div className="flex flex-col gap-2">
            <Controller
              control={form.control}
              name="date"
              render={({ field }) => (
                <DateField
                  label="Date"
                  {...(field.value ? { value: field.value } : {})}
                  onChange={field.onChange}
                />
              )}
            />
            <FieldError message={errors.date?.message} />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="holiday-name" className="text-caption text-text-secondary">
              Name
            </label>
            <Input
              id="holiday-name"
              placeholder="e.g. New Year's Eve (company day off)"
              className="text-body"
              aria-invalid={errors.name ? true : undefined}
              {...form.register("name")}
            />
            <FieldError message={errors.name?.message} />
          </div>

          <fieldset className="flex flex-col gap-2">
            <legend className="text-caption text-text-secondary mb-2">Type</legend>
            <div className="flex flex-wrap gap-2">
              {HOLIDAY_KINDS.map((value) => (
                <Chip
                  key={value}
                  selected={kind === value}
                  aria-pressed={kind === value}
                  onClick={() => form.setValue("kind", value)}
                >
                  {HOLIDAY_KIND_LABEL[value]}
                </Chip>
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

          <footer className="flex justify-end gap-2">
            <AlertDialogCancel asChild>
              <Button variant="outline">Cancel</Button>
            </AlertDialogCancel>
            <Button type="submit">Add date</Button>
          </footer>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}
