import type { ReactNode } from "react";
import { FieldError } from "./field-error";

/** Kotak isian putih bergaris (Figma "Box" di dialog dan drawer admin): untuk `Input`, `SelectMenu`, `DateField` */
export const FIELD_BOX = "bg-surface-default border-border text-body rounded-control border";

type FormFieldProps = {
  label: string;
  /** id isian yang dihubungkan ke label */
  htmlFor: string;
  /** Teks abu-abu kecil di bawah isian */
  hint?: string;
  error?: string | undefined;
  children: ReactNode;
};

/** Label kecil, isian, keterangan, dan pesan error. Dipakai form dialog dan drawer admin. */
export function FormField({ label, htmlFor, hint, error, children }: FormFieldProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={htmlFor} className="text-caption text-text-secondary">
        {label}
      </label>
      {children}
      {hint && !error ? <p className="text-caption text-text-secondary">{hint}</p> : null}
      <FieldError message={error} />
    </div>
  );
}
