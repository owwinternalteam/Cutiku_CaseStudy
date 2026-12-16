import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  /** Kolom input; pasang `aria-describedby={`${id}-error`}` dan `aria-invalid` sendiri */
  children: ReactNode;
};

/** Label, kolom, dan pesan error merah di bawahnya (Figma 01c). */
export function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-body text-text-primary font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-caption text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
