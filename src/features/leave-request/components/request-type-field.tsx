"use client";

import { useId } from "react";
import { FormField } from "@/components/shared/form-field";
import { SelectMenu } from "@/components/shared/select-menu";
import { REQUEST_TYPE_LABEL } from "../constants";
import {
  leaveTypeOptions,
  PERMIT_TYPE_OPTIONS,
  specialEventOptions,
  WFH_DURATION_OPTIONS,
} from "../request-form-options";
import { findSpecialEvent, type RequestFormState, type SpecialEvent } from "../request-form-state";

type RequestTypeFieldProps = {
  state: RequestFormState;
  onPatch: (patch: Partial<RequestFormState>) => void;
  annualAvailable: number;
  specialEvents: SpecialEvent[];
};

/**
 * Dropdown pertama di form, berganti sesuai kartu: jenis cuti (04g), jenis izin (04b),
 * atau durasi WFH (04i). Cuti khusus menambah pilihan peristiwa.
 */
export function RequestTypeField({
  state,
  onPatch,
  annualAvailable,
  specialEvents,
}: RequestTypeFieldProps) {
  const id = useId();
  if (state.group === "wfh") {
    return (
      <FormField label="Duration" htmlFor={id}>
        <SelectMenu
          id={id}
          variant="filled"
          value={state.durationUnit}
          onChange={(durationUnit) => onPatch({ durationUnit })}
          options={WFH_DURATION_OPTIONS}
          placeholder="Select duration"
        />
      </FormField>
    );
  }
  if (state.group === "permit") {
    return (
      <FormField label="Permit type" htmlFor={id}>
        <SelectMenu
          id={id}
          variant="filled"
          value={state.type ?? ""}
          onChange={(type) => onPatch({ type, time: undefined })}
          options={PERMIT_TYPE_OPTIONS}
          placeholder="Select permit type"
        />
      </FormField>
    );
  }
  const event = findSpecialEvent(specialEvents, state.specialEventId);
  return (
    <>
      <FormField label="Leave type" htmlFor={id}>
        <SelectMenu
          id={id}
          variant="filled"
          value={state.type ?? ""}
          onChange={(type) => onPatch({ type, durationUnit: "full_day" })}
          options={leaveTypeOptions(annualAvailable)}
          placeholder="Select leave type"
          {...(state.type === "special" && event
            ? {
                displayValue: `${REQUEST_TYPE_LABEL.special} · ${event.name} (${event.days} days)`,
              }
            : {})}
        />
      </FormField>
      {state.type === "special" ? (
        <FormField label="Event" htmlFor={`${id}-event`}>
          <SelectMenu
            id={`${id}-event`}
            variant="filled"
            value={state.specialEventId ?? ""}
            onChange={(specialEventId) => onPatch({ specialEventId })}
            options={specialEventOptions(specialEvents)}
            placeholder="Select event"
          />
        </FormField>
      ) : null}
    </>
  );
}
