"use client";

import { AttachmentUpload } from "@/components/shared/attachment-upload";
import { isBeforeDay } from "@/lib/calendar";
import type { RequestFormState } from "../request-form-state";

type AttachmentCopy = { label: string; hint: string; note: string };

// Teks dari Figma 04j (sakit >1 hari), 04k (cuti khusus), 04l (melahirkan)
const SICK: AttachmentCopy = {
  label: "Doctor’s note (required)",
  hint: "Upload doctor’s note · PDF, JPG or PNG, max 5 MB",
  note: "Required because this sick leave is longer than 1 day. Only HR can see it.",
};
const SPECIAL: AttachmentCopy = {
  label: "Supporting document",
  hint: "Upload invitation or certificate · PDF, JPG or PNG",
  note: "Can be uploaded up to 7 days after you return.",
};
const MATERNITY: AttachmentCopy = {
  label: "Doctor’s or midwife’s letter (required)",
  hint: "Upload letter with due date · PDF, JPG or PNG",
  note: "From your doctor’s or midwife’s letter.",
};

function copyFor(state: RequestFormState): AttachmentCopy | null {
  if (state.type === "special") return SPECIAL;
  if (state.type === "maternity") return MATERNITY;
  const multiDay = state.startDate && state.endDate && isBeforeDay(state.startDate, state.endDate);
  return state.type === "sick" && multiDay ? SICK : null;
}

type RequestAttachmentFieldProps = {
  state: RequestFormState;
  onChange: (file: File | null) => void;
  error?: string;
};

/** Lampiran yang muncul sesuai jenis cuti. Jenis lain tidak butuh lampiran. */
export function RequestAttachmentField({ state, onChange, error }: RequestAttachmentFieldProps) {
  const copy = copyFor(state);
  if (!copy) return null;
  return (
    <div className="flex flex-col gap-2">
      <AttachmentUpload
        label={copy.label}
        hint={copy.hint}
        value={state.attachment}
        onChange={onChange}
        {...(error ? { error } : {})}
      />
      {error ? null : <p className="text-caption text-text-secondary">{copy.note}</p>}
    </div>
  );
}
