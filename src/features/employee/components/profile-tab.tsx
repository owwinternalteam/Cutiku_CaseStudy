"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { DateField } from "@/components/shared/date-range-picker";
import { FieldError } from "@/components/shared/field-error";
import { FIELD_BOX, FormField } from "@/components/shared/form-field";
import { InfoNotice } from "@/components/shared/info-notice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { findByEmail, firstName } from "../employees";
import { profileFormSchema, type ProfileFormValues } from "../schema";
import type { Employee } from "../types";
import { TeamSelect } from "./team-select";
import type { EmployeeActions } from "./use-employee-directory";

/** "Rina has 2 pending requests and approved leave on 23–24 Dec." atau null */
function openItems(employee: Employee): string | null {
  const parts = [
    employee.pendingRequests > 0
      ? `${employee.pendingRequests} pending ${employee.pendingRequests === 1 ? "request" : "requests"}`
      : null,
    employee.upcomingLeave ? `approved leave on ${employee.upcomingLeave}` : null,
  ].filter(Boolean);
  return parts.length === 0 ? null : `${firstName(employee.name)} has ${parts.join(" and ")}.`;
}

type ProfileTabProps = {
  employee: Employee;
  employees: Employee[];
  teams: string[];
  actions: EmployeeActions;
};

/** Tab profil (Figma 13f, 13g): ubah data, status akun login, dan nonaktifkan/aktifkan lagi. */
export function ProfileTab({ employee, employees, teams, actions }: ProfileTabProps) {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: employee.name,
      email: employee.email,
      team: employee.team,
      joinDate: employee.joinDate,
    },
  });
  const { errors, isDirty } = form.formState;
  const name = firstName(employee.name);
  const warning = openItems(employee);

  const submit = form.handleSubmit((values) => {
    const owner = findByEmail(employees, values.email, employee.id);
    if (owner) {
      form.setError("email", { message: `This email is already used by ${owner.name}.` });
      return;
    }
    actions.saveProfile(employee, values);
    form.reset(values);
  });

  return (
    <form noValidate onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-6">
        <FormField label="Full name" htmlFor="profile-name" error={errors.name?.message}>
          <Input id="profile-name" className={FIELD_BOX} {...form.register("name")} />
        </FormField>
        <FormField label="Office email" htmlFor="profile-email" error={errors.email?.message}>
          <Input
            id="profile-email"
            type="email"
            className={FIELD_BOX}
            aria-invalid={errors.email ? true : undefined}
            {...form.register("email")}
          />
        </FormField>
        <FormField label="Team" htmlFor="profile-team" error={errors.team?.message}>
          <Controller
            control={form.control}
            name="team"
            render={({ field }) => (
              <TeamSelect
                id="profile-team"
                teams={teams}
                value={field.value}
                onChange={field.onChange}
                invalid={!!errors.team}
              />
            )}
          />
        </FormField>
        <div className="flex flex-col gap-2">
          <Controller
            control={form.control}
            name="joinDate"
            render={({ field }) => (
              <DateField
                label="Join date"
                className={`${FIELD_BOX} h-11`}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          <p className="text-caption text-text-secondary">
            Changing it recalculates prorate &amp; waiting period.
          </p>
          <FieldError message={errors.joinDate?.message} />
        </div>
        <div className="border-border flex flex-col gap-1 rounded-md border px-4 py-3">
          <p className="text-body text-text-primary">Login account</p>
          <p className="text-caption text-text-secondary">
            {employee.active
              ? `Active · signs in with ${employee.email}`
              : "Deactivated · cannot sign in"}
          </p>
        </div>
      </div>

      <footer className="border-border flex justify-between gap-2 border-t px-6 py-4">
        {employee.active ? (
          <ConfirmDialog
            trigger={<Button variant="danger">Deactivate employee</Button>}
            title={`Deactivate ${employee.name}?`}
            description={`${name} can no longer sign in. History and balances are kept, and you can reactivate the account later.`}
            confirmLabel="Deactivate"
            tone="danger"
            onConfirm={() => actions.setActive(employee, false)}
          >
            {warning ? (
              <InfoNotice title={warning}>
                What happens to them is not defined in the PRD yet.
              </InfoNotice>
            ) : null}
          </ConfirmDialog>
        ) : (
          <Button variant="outline" onClick={() => actions.setActive(employee, true)}>
            Reactivate employee
          </Button>
        )}
        <Button type="submit" disabled={!isDirty}>
          Save changes
        </Button>
      </footer>
    </form>
  );
}
