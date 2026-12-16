"use client";

import { useState, type ReactNode } from "react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import { ReasonField } from "./reason-field";

type ReasonFieldConfig = { label: string; placeholder?: string } & (
  { required?: false } | { required: true; requiredMessage: string }
);

type ConfirmDialogProps = {
  /** Tombol yang membuka dialog */
  trigger: ReactNode;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  /** danger = tombol merah (tolak, batalkan) */
  tone?: "default" | "danger";
  reasonField?: ReasonFieldConfig;
  /** Dipanggil dengan alasan (sudah di-trim, "" kalau tidak ada). Dialog tertutup setelah selesai */
  onConfirm: (reason: string) => Promise<void> | void;
  /** Isi tambahan di bawah deskripsi, misalnya ringkasan yang terdampak */
  children?: ReactNode;
};

const BUTTON =
  "rounded-control text-body flex h-11 items-center justify-center px-5 transition-opacity disabled:opacity-50";

/** Dialog konfirmasi: batalkan, minta pembatalan, setujui, tolak. Alasan opsional atau wajib. */
export function ConfirmDialog({
  trigger,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  tone = "default",
  reasonField,
  onConfirm,
  children,
}: ConfirmDialogProps) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [showError, setShowError] = useState(false);
  const [pending, setPending] = useState(false);

  function handleOpenChange(next: boolean) {
    if (pending) return;
    setOpen(next);
    if (!next) {
      setReason("");
      setShowError(false);
    }
  }

  async function handleConfirm() {
    const trimmed = reason.trim();
    if (reasonField?.required && !trimmed) {
      setShowError(true);
      return;
    }
    setPending(true);
    try {
      await onConfirm(trimmed);
      setOpen(false);
      setReason("");
    } finally {
      setPending(false);
    }
  }

  const errorMessage =
    showError && reasonField?.required && !reason.trim() ? reasonField.requiredMessage : undefined;

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      <AlertDialogContent>
        <div className="flex flex-col gap-2">
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </div>
        {children}
        {reasonField ? (
          <ReasonField
            label={reasonField.label}
            {...(reasonField.placeholder ? { placeholder: reasonField.placeholder } : {})}
            value={reason}
            onChange={setReason}
            {...(errorMessage ? { error: errorMessage } : {})}
          />
        ) : null}
        <div className="flex justify-end gap-2">
          <AlertDialogCancel
            disabled={pending}
            className={cn(
              BUTTON,
              "border-border bg-card text-text-primary hover:bg-surface-muted border",
            )}
          >
            {cancelLabel}
          </AlertDialogCancel>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={pending}
            aria-busy={pending}
            className={cn(
              BUTTON,
              "hover:opacity-90",
              tone === "danger"
                ? "bg-destructive text-destructive-foreground"
                : "shadow-raised text-primary-foreground bg-(image:--gradient-raised)",
            )}
          >
            {confirmLabel}
          </button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
