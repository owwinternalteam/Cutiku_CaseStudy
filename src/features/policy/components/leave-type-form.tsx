"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Paperclip, Wallet, X } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SheetClose, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { leaveTypeFormSchema, type LeaveTypeFormValues } from "../schema";
import type { LeaveType } from "../types";
import { EventQuotaList } from "./event-quota-list";
import { ToggleRow } from "./toggle-row";
import { UnitChips } from "./unit-chips";

const QUOTA_NOTE =
  'Employees pick the event on the form; requests above the quota are blocked: "Special leave for {event} is max {n} days."';

function deductionDescription(deducts: boolean, hasEvents: boolean): string {
  if (deducts) return "On: days are deducted from the annual balance.";
  return hasEvents
    ? "Off: uses its own quota per event."
    : "Off: doesn't reduce the annual balance.";
}

function attachmentDescription(required: boolean): string {
  return required
    ? "On: employees must attach proof. JPG, PNG or PDF, max 5 MB."
    : "Off: employees may attach proof, but it is optional. JPG, PNG or PDF, max 5 MB.";
}

type LeaveTypeFormProps = {
  leaveType: LeaveType;
  onSave: (values: LeaveTypeFormValues) => void;
};

/** Isi drawer edit jenis cuti (11b): nama, satuan, potong saldo, kuota peristiwa, lampiran. */
export function LeaveTypeForm({ leaveType, onSave }: LeaveTypeFormProps) {
  const hasEvents = leaveType.events !== undefined;
  const form = useForm<LeaveTypeFormValues>({
    resolver: zodResolver(leaveTypeFormSchema),
    defaultValues: {
      name: leaveType.name,
      units: leaveType.units,
      deductsAnnual: leaveType.deductsAnnual,
      attachmentRequired: leaveType.attachmentRequired,
      events: leaveType.events ?? [],
    },
  });
  const { errors } = form.formState;

  return (
    <form noValidate onSubmit={form.handleSubmit(onSave)} className="flex min-h-0 flex-1 flex-col">
      <header className="border-border flex items-start justify-between gap-3 border-b px-6 py-5">
        <div className="flex flex-col gap-1">
          <SheetDescription>Edit leave type</SheetDescription>
          <SheetTitle>{leaveType.name}</SheetTitle>
        </div>
        <SheetClose
          aria-label="Close"
          className="bg-surface-muted text-icon-primary focus-visible:ring-ring flex size-8 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:outline-none"
        >
          <X className="size-4" strokeWidth={2.25} />
        </SheetClose>
      </header>

      <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="leave-type-name" className="text-caption text-text-primary">
            Name
          </label>
          <Input
            id="leave-type-name"
            aria-invalid={errors.name ? true : undefined}
            {...form.register("name")}
          />
          {errors.name ? (
            <p role="alert" className="text-caption text-surface-danger">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <p id="leave-type-unit" className="text-caption text-text-primary">
            Unit
          </p>
          <Controller
            control={form.control}
            name="units"
            render={({ field }) => (
              <UnitChips
                value={field.value}
                onChange={field.onChange}
                labelledBy="leave-type-unit"
              />
            )}
          />
          {errors.units ? (
            <p role="alert" className="text-caption text-surface-danger">
              {errors.units.message}
            </p>
          ) : null}
        </div>

        <Controller
          control={form.control}
          name="deductsAnnual"
          render={({ field }) => (
            <ToggleRow
              icon={Wallet}
              tone="violet"
              title="Deducts annual leave"
              description={deductionDescription(field.value, hasEvents)}
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />

        {hasEvents ? <EventQuotaList form={form} /> : null}

        <Controller
          control={form.control}
          name="attachmentRequired"
          render={({ field }) => (
            <ToggleRow
              icon={Paperclip}
              tone="blue"
              title="Attachment required"
              description={attachmentDescription(field.value)}
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />

        {hasEvents ? (
          <p className="bg-surface-muted text-caption text-text-secondary rounded-sm px-4 py-3">
            {QUOTA_NOTE}
          </p>
        ) : null}
      </div>

      <footer className="border-border flex justify-end gap-2 border-t px-6 py-4">
        <SheetClose asChild>
          <Button variant="outline">Cancel</Button>
        </SheetClose>
        <Button type="submit">Save type</Button>
      </footer>
    </form>
  );
}
