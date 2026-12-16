"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { House, UserPlus } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { globalSettingsSchema } from "../schema";
import type { GlobalSettings } from "../types";
import { DrawerFormShell } from "./drawer-form-shell";
import { NumberField } from "./number-field";
import { ToggleRow } from "./toggle-row";

type GlobalRulesFormProps = {
  settings: GlobalSettings;
  onSave: (settings: GlobalSettings) => void;
};

/** Isi drawer aturan umum (frame Figma 11g). */
export function GlobalRulesForm({ settings, onSave }: GlobalRulesFormProps) {
  const form = useForm<GlobalSettings>({
    resolver: zodResolver(globalSettingsSchema),
    defaultValues: settings,
  });
  const { errors } = form.formState;
  const number = (name: keyof GlobalSettings) => form.register(name, { valueAsNumber: true });

  return (
    <DrawerFormShell
      eyebrow="Edit"
      title="Global rules"
      submitLabel="Save rules"
      onSubmit={form.handleSubmit(onSave)}
    >
      <NumberField
        label="Annual allowance"
        unit="days"
        hint="Granted on 1 January."
        error={errors.annualAllowanceDays?.message}
        {...number("annualAllowanceDays")}
      />
      <NumberField
        label="Waiting period"
        unit="months"
        hint="Leave & late arrival locked."
        error={errors.waitingPeriodMonths?.message}
        {...number("waitingPeriodMonths")}
      />
      <Controller
        control={form.control}
        name="prorateNewEmployees"
        render={({ field }) => (
          <ToggleRow
            icon={UserPlus}
            tone="violet"
            title="Prorate new employees"
            description="1 day per full month after the join month."
            checked={field.value}
            onCheckedChange={field.onChange}
          />
        )}
      />
      <Controller
        control={form.control}
        name="allowWfhDuringWaiting"
        render={({ field }) => (
          <ToggleRow
            icon={House}
            tone="rose"
            title="Allow WFH during waiting period"
            description="Employees in waiting period may still submit WFH."
            checked={field.value}
            onCheckedChange={field.onChange}
          />
        )}
      />
      <NumberField
        label="Past dates (sick leave only)"
        unit="days back"
        error={errors.pastDatesSickDays?.message}
        {...number("pastDatesSickDays")}
      />
      <NumberField
        label="Overdue reminder after"
        unit="workdays"
        error={errors.overdueReminderWorkdays?.message}
        {...number("overdueReminderWorkdays")}
      />
      <NumberField
        label="Team capacity warning at"
        unit="% of team"
        hint="Shown on the form and approval card. Never blocks the request."
        error={errors.teamCapacityPercent?.message}
        {...number("teamCapacityPercent")}
      />
      <p className="bg-surface-muted text-caption text-text-secondary rounded-sm px-4 py-3">
        Unused balance expires on 31 December. Carry-forward is not available in this version.
      </p>
    </DrawerFormShell>
  );
}
