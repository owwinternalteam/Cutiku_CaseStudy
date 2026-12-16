"use client";

import { CircleAlert } from "lucide-react";
import { useId } from "react";
import { cn } from "@/lib/utils";

type ReasonFieldProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  /** Pesan merah di bawah kolom. Kosong = tidak ada error */
  error?: string;
};

/** Kolom alasan/catatan di dialog konfirmasi (setujui, tolak, minta pembatalan). */
export function ReasonField({ label, placeholder, value, onChange, error }: ReasonFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-caption text-text-primary">
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "bg-card text-body text-text-primary placeholder:text-text-placeholder h-24 resize-none rounded-sm border p-3 outline-none",
          error ? "border-destructive" : "border-border focus:border-ring",
        )}
      />
      {error ? (
        <p id={errorId} className="text-caption text-destructive flex items-center gap-1">
          <CircleAlert className="size-4 shrink-0" strokeWidth={2} aria-hidden />
          {error}
        </p>
      ) : null}
    </div>
  );
}
