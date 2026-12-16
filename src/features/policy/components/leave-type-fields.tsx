import { Paperclip, Wallet } from "lucide-react";
import { Controller, type UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import type { LeaveTypeFormValues } from "../schema";
import { AllowanceField } from "./allowance-field";
import { EventQuotaList } from "./event-quota-list";
import { ToggleRow } from "./toggle-row";
import { TONE_ORDER } from "./tone-icon-box";
import { UnitChips } from "./unit-chips";

const QUOTA_NOTE =
  'Employees pick the event on the form; requests above the quota are blocked: "Special leave for {event} is max {n} days."';

function deductionDescription(deducts: boolean, hasEvents: boolean): string {
  if (deducts) return "On: uses the 12-day annual balance.";
  return hasEvents
    ? "Off: uses its own quota per event."
    : "Off: doesn't reduce the annual balance.";
}

function attachmentDescription(required: boolean, isNew: boolean): string {
  if (isNew) return "JPG, PNG or PDF, max 5 MB.";
  return required
    ? "On: employees must attach proof. JPG, PNG or PDF, max 5 MB."
    : "Off: employees may attach proof, but it is optional. JPG, PNG or PDF, max 5 MB.";
}

function FieldError({ message }: { message: string | undefined }) {
  return message ? (
    <p role="alert" className="text-caption text-surface-danger">
      {message}
    </p>
  ) : null;
}

type LeaveTypeFieldsProps = {
  form: UseFormReturn<LeaveTypeFormValues>;
  /** Jenis baru menampilkan pilihan jatah. Jenis lama memakai jatah yang sudah ada */
  isNew: boolean;
};

/** Isi drawer jenis cuti: nama, satuan, potong saldo, jatah, kuota peristiwa, lampiran. */
export function LeaveTypeFields({ form, isNew }: LeaveTypeFieldsProps) {
  const { errors } = form.formState;
  const hasEvents = form.watch("allowance").kind === "per_event";
  // Warna ikon berganti berurutan sepanjang drawer, termasuk ikon tiap peristiwa (sesuai Figma)
  const eventCount = hasEvents ? form.watch("events").length : 0;
  const attachmentTone = TONE_ORDER[(1 + eventCount) % TONE_ORDER.length] ?? "rose";

  return (
    <>
      <div className="flex flex-col gap-2">
        <label htmlFor="leave-type-name" className="text-caption text-text-primary">
          Name
        </label>
        <Input
          id="leave-type-name"
          placeholder="e.g. Bereavement leave"
          className="bg-surface-default text-body rounded-sm px-3"
          aria-invalid={errors.name ? true : undefined}
          {...form.register("name")}
        />
        <FieldError message={errors.name?.message} />
      </div>

      <div className="flex flex-col gap-2">
        <p id="leave-type-unit" className="text-caption text-text-primary">
          Unit
        </p>
        <Controller
          control={form.control}
          name="units"
          render={({ field }) => (
            <UnitChips value={field.value} onChange={field.onChange} labelledBy="leave-type-unit" />
          )}
        />
        <FieldError message={errors.units?.message} />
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

      {isNew ? (
        <Controller
          control={form.control}
          name="allowance"
          render={({ field, fieldState }) => (
            <AllowanceField
              value={field.value}
              onChange={field.onChange}
              {...(fieldState.error?.message ? { error: fieldState.error.message } : {})}
            />
          )}
        />
      ) : null}

      {hasEvents ? <EventQuotaList form={form} /> : null}

      <Controller
        control={form.control}
        name="attachmentRequired"
        render={({ field }) => (
          <ToggleRow
            icon={Paperclip}
            tone={attachmentTone}
            title="Attachment required"
            description={attachmentDescription(field.value, isNew)}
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
    </>
  );
}
