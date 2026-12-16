import type { LeaveTypeFormValues } from "./schema";
import type { LeaveType } from "./types";

/** Nilai awal drawer: dari jenis yang diedit, atau kosong untuk jenis baru. */
export function toFormValues(leaveType?: LeaveType): LeaveTypeFormValues {
  if (!leaveType) {
    return {
      name: "",
      units: ["full_day"],
      deductsAnnual: true,
      attachmentRequired: false,
      allowance: { kind: "none" },
      events: [],
    };
  }
  return {
    name: leaveType.name,
    units: leaveType.units,
    deductsAnnual: leaveType.deductsAnnual,
    attachmentRequired: leaveType.attachmentRequired,
    allowance: leaveType.events ? { kind: "per_event" } : { kind: "none" },
    events: leaveType.events ?? [],
  };
}

/** Hasil drawer edit digabung ke jenis cuti. Kuota peristiwa hanya untuk jenis yang memang punya. */
export function applyLeaveTypeForm(leaveType: LeaveType, values: LeaveTypeFormValues): LeaveType {
  const { allowance: _allowance, events, ...rest } = values;
  return leaveType.events === undefined
    ? { ...leaveType, ...rest }
    : { ...leaveType, ...rest, events };
}

/** Jenis cuti baru dari drawer tambah. Langsung aktif. */
export function createLeaveType(values: LeaveTypeFormValues, id: string): LeaveType {
  const { allowance, events, ...rest } = values;
  const base: LeaveType = {
    id,
    ...rest,
    active: true,
    allowance: allowance.kind === "days_per_year" ? `${allowance.days} days / year` : "No limit",
  };
  return allowance.kind === "per_event" ? { ...base, events } : base;
}
