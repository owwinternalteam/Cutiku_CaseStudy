"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, useWatch } from "react-hook-form";
import { FieldError } from "@/components/shared/field-error";
import { DateField } from "@/components/shared/date-range-picker";
import { FormDialog } from "@/components/shared/form-dialog";
import { FIELD_BOX, FormField } from "@/components/shared/form-field";
import { Input } from "@/components/ui/input";
import { findByEmail, joinSummary } from "../employees";
import { employeeFormSchema, type EmployeeFormValues } from "../schema";
import type { Employee, EmployeeRules } from "../types";
import { TeamSelect } from "./team-select";
import { DEFAULT_WFH, WfhSelect } from "./wfh-select";

const DEFAULTS: Partial<EmployeeFormValues> = {
  name: "",
  email: "",
  team: "",
  ...DEFAULT_WFH,
};

type AddEmployeeDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teams: string[];
  rules: EmployeeRules;
  employees: Employee[];
  onAdd: (values: EmployeeFormValues) => void;
};

/** Dialog tambah karyawan (Figma 13c, 13e). Akun login langsung dibuat. */
export function AddEmployeeDialog({
  open,
  onOpenChange,
  teams,
  rules,
  employees,
  onAdd,
}: AddEmployeeDialogProps) {
  const form = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeFormSchema),
    defaultValues: DEFAULTS,
  });
  const { errors } = form.formState;
  const joinDate = useWatch({ control: form.control, name: "joinDate" });

  function handleOpenChange(next: boolean) {
    if (!next) form.reset(DEFAULTS);
    onOpenChange(next);
  }

  /** true kalau email sudah dipakai (pesan error langsung dipasang, Figma 13e) */
  function emailTaken(email: string | undefined): boolean {
    const owner = email ? findByEmail(employees, email) : undefined;
    if (owner) form.setError("email", { message: `This email is already used by ${owner.name}.` });
    return owner !== undefined;
  }

  const submit = form.handleSubmit(
    (values) => {
      if (emailTaken(values.email)) return;
      onAdd(values);
      handleOpenChange(false);
    },
    () => emailTaken(form.getValues("email")),
  );

  return (
    <FormDialog
      open={open}
      onOpenChange={handleOpenChange}
      title="Add employee"
      description="A login account is created right away. The employee signs in with their office email."
      submitLabel="Add employee"
      onSubmit={submit}
    >
      <FormField label="Full name" htmlFor="employee-name" error={errors.name?.message}>
        <Input id="employee-name" className={FIELD_BOX} {...form.register("name")} />
      </FormField>
      <FormField label="Office email" htmlFor="employee-email" error={errors.email?.message}>
        <Input
          id="employee-email"
          type="email"
          placeholder="name@company.com"
          className={FIELD_BOX}
          aria-invalid={errors.email ? true : undefined}
          {...form.register("email")}
        />
      </FormField>
      <div className="flex flex-col gap-5 sm:flex-row sm:gap-3 sm:*:flex-1">
        <FormField label="Team" htmlFor="employee-team" error={errors.team?.message}>
          <Controller
            control={form.control}
            name="team"
            render={({ field }) => (
              <TeamSelect
                id="employee-team"
                teams={teams}
                value={field.value}
                onChange={field.onChange}
                invalid={!!errors.team}
              />
            )}
          />
        </FormField>
        <div className="flex min-w-0 flex-col gap-2">
          <Controller
            control={form.control}
            name="joinDate"
            render={({ field }) => (
              <DateField
                label="Join date"
                className={`${FIELD_BOX} h-11`}
                {...(field.value ? { value: field.value } : {})}
                onChange={field.onChange}
              />
            )}
          />
          <FieldError message={errors.joinDate?.message} />
        </div>
      </div>
      <div className="flex flex-col gap-5 sm:flex-row sm:gap-3 sm:*:flex-1">
        <FormField
          label="Opening balance (optional)"
          htmlFor="employee-opening"
          error={errors.openingBalance?.message}
        >
          <Input
            id="employee-opening"
            type="number"
            min={0}
            step={0.5}
            placeholder="Auto: prorated (days)"
            className={FIELD_BOX}
            {...form.register("openingBalance", {
              setValueAs: (value: string) => (value === "" ? undefined : Number(value)),
            })}
          />
        </FormField>
        <FormField label="WFH allowance" htmlFor="employee-wfh">
          <Controller
            control={form.control}
            name="wfhKind"
            render={({ field }) => (
              <WfhSelect
                id="employee-wfh"
                value={{ wfhKind: field.value, wfhDays: form.getValues("wfhDays") }}
                onChange={(value) => {
                  field.onChange(value.wfhKind);
                  form.setValue("wfhDays", value.wfhDays);
                }}
              />
            )}
          />
        </FormField>
      </div>
      <p className="text-body text-text-primary rounded-md bg-(image:--gradient-banner-soft) px-3.5 py-3">
        {joinDate
          ? joinSummary(joinDate, rules)
          : "Pick a join date to see the prorated allowance and waiting period."}
      </p>
    </FormDialog>
  );
}
