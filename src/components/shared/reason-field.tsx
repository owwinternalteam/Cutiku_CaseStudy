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
  /** outline: kotak putih bergaris (dialog). filled: kotak abu besar di form pengajuan (Figma 04) */
  variant?: "outline" | "filled";
};

const BOX_CLASS = {
  outline: "bg-card h-24 rounded-sm border p-3",
  filled: "bg-surface-control rounded-control h-28 border border-transparent px-4 py-3.5",
};

/** Kolom alasan/catatan di dialog konfirmasi (setujui, tolak, minta pembatalan). */
export function ReasonField({
  label,
  placeholder,
  value,
  onChange,
  error,
  variant = "outline",
}: ReasonFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className={cn(
          "text-caption",
          variant === "filled" ? "text-text-secondary" : "text-text-primary",
        )}
      >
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
          "text-body text-text-primary placeholder:text-text-placeholder resize-none outline-none",
          BOX_CLASS[variant],
          error && "border-destructive",
          !error &&
            (variant === "filled" ? "focus:border-ring" : "border-border focus:border-ring"),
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
