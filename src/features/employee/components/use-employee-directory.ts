"use client";

import { useState } from "react";
import { formatDays } from "@/lib/format";
import { toast } from "@/lib/toast";
import { firstName, possessive, proratedEntitlement, wfhLabel } from "../employees";
import type { AdjustmentFormValues, EmployeeFormValues, ProfileFormValues } from "../schema";
import type {
  ActivityEntry,
  ActivityKind,
  Employee,
  EmployeeDirectory,
  WfhAllowance,
} from "../types";

function toWfh(values: Pick<EmployeeFormValues, "wfhKind" | "wfhDays">): WfhAllowance {
  if (values.wfhKind === "per_month") return { kind: "per_month", days: values.wfhDays };
  return { kind: values.wfhKind };
}

/**
 * Data halaman karyawan beserta aksinya: tambah, ubah profil, nonaktifkan, jatah WFH, koreksi saldo.
 * Setiap aksi menulis riwayat aktivitas (A-13) dan menampilkan toast.
 * Sementara disimpan di state lokal. Simpan ke database lewat server action nanti.
 */
export function useEmployeeDirectory(data: EmployeeDirectory) {
  const [employees, setEmployees] = useState(data.employees);
  const [activity, setActivity] = useState(data.activity);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const admin = data.adminName;

  function log(employeeId: string, kind: ActivityKind, text: { message: string; note?: string }) {
    const entry: ActivityEntry = {
      id: crypto.randomUUID(),
      employeeId,
      kind,
      at: new Date(),
      ...text,
    };
    setActivity((current) => [entry, ...current]);
  }

  function update(id: string, change: (employee: Employee) => Employee) {
    setEmployees((current) => current.map((e) => (e.id === id ? change(e) : e)));
  }

  function add(values: EmployeeFormValues) {
    const year = values.joinDate.getFullYear();
    const available =
      values.openingBalance ??
      proratedEntitlement(values.joinDate, year, data.rules.annualAllowanceDays);
    const employee: Employee = {
      id: crypto.randomUUID(),
      name: values.name,
      email: values.email,
      team: values.team,
      joinDate: values.joinDate,
      active: true,
      openingBalance: values.openingBalance ?? null,
      balance: { available, held: 0, used: 0, collective: 0 },
      wfh: toWfh(values),
      pendingRequests: 0,
      upcomingLeave: null,
    };
    setEmployees((current) => [employee, ...current]);
    setHighlightedId(employee.id);
    log(employee.id, "profile", {
      message: `${admin} added ${employee.name}. Login account created.`,
    });
    toast.success(`${employee.name} added. Login account created.`);
  }

  function saveProfile(employee: Employee, values: ProfileFormValues) {
    update(employee.id, (e) => ({ ...e, ...values }));
    log(employee.id, "profile", {
      message: `${admin} updated ${possessive(firstName(values.name))} profile`,
    });
    toast.success(`${possessive(values.name)} profile saved.`);
  }

  function setActive(employee: Employee, active: boolean) {
    update(employee.id, (e) => ({ ...e, active }));
    const verb = active ? "reactivated" : "deactivated";
    log(employee.id, "profile", { message: `${admin} ${verb} ${employee.name}` });
    toast.success(`${employee.name} ${verb}.`);
  }

  function setWfh(employee: Employee, wfh: WfhAllowance) {
    update(employee.id, (e) => ({ ...e, wfh }));
    log(employee.id, "wfh", {
      message: `${admin} changed WFH allowance from ${wfhLabel(employee.wfh)} to ${wfhLabel(wfh)}`,
    });
    toast.success(`${possessive(firstName(employee.name))} WFH allowance set to ${wfhLabel(wfh)}.`);
  }

  function adjust(employee: Employee, values: AdjustmentFormValues) {
    const before = employee.balance.available;
    const after = values.mode === "add" ? before + values.days : before - values.days;
    const name = possessive(firstName(employee.name));
    update(employee.id, (e) => ({ ...e, balance: { ...e.balance, available: after } }));
    const action =
      values.mode === "add"
        ? `added ${formatDays(values.days)} to`
        : `deducted ${formatDays(values.days)} from`;
    log(employee.id, "balance", {
      message: `${admin} ${action} ${name} balance (${before} → ${formatDays(after)})`,
      note: values.reason,
    });
    toast.success(`${name} balance updated to ${formatDays(after)}.`);
  }

  return {
    employees,
    activity,
    highlightedId,
    add,
    saveProfile,
    setActive,
    setWfh,
    adjust,
  };
}

export type EmployeeActions = ReturnType<typeof useEmployeeDirectory>;
