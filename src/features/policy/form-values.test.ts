import { describe, expect, it } from "vitest";
import { applyLeaveTypeForm, createLeaveType, toFormValues } from "./form-values";
import type { LeaveType } from "./types";

const SICK: LeaveType = {
  id: "sick",
  name: "Sick leave",
  deductsAnnual: false,
  allowance: "No limit",
  active: true,
  units: ["full_day"],
  attachmentRequired: true,
};

describe("createLeaveType", () => {
  it("menulis jatah per tahun dari jumlah hari", () => {
    const values = {
      ...toFormValues(),
      name: "Study leave",
      allowance: { kind: "days_per_year" as const, days: 5 },
    };
    expect(createLeaveType(values, "new").allowance).toBe("5 days / year");
  });

  it("menyimpan peristiwa hanya untuk kuota per peristiwa", () => {
    const events = [{ id: "e1", name: "Graduation", days: 1 }];
    const withEvents = {
      ...toFormValues(),
      name: "Family",
      allowance: { kind: "per_event" as const },
      events,
    };
    const noLimit = { ...toFormValues(), name: "Family", events };
    expect(createLeaveType(withEvents, "a").events).toEqual(events);
    expect(createLeaveType(noLimit, "b").events).toBeUndefined();
  });
});

describe("applyLeaveTypeForm", () => {
  it("tidak menambah peristiwa ke jenis yang tidak punya kuota per peristiwa", () => {
    const values = {
      ...toFormValues(SICK),
      name: "Sick",
      events: [{ id: "x", name: "X", days: 1 }],
    };
    const result = applyLeaveTypeForm(SICK, values);
    expect(result.name).toBe("Sick");
    expect(result.events).toBeUndefined();
  });
});
