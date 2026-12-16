"use client";

import { useTransition } from "react";
import type { AppRole } from "@/components/shared/app-shell";
import { cn } from "@/lib/utils";
import { markAllNotificationsReadAction } from "../actions";

type MarkAllReadButtonProps = {
  role: AppRole;
  disabled: boolean;
  variant?: "button" | "link";
};

/** "Mark all as read": tombol di judul halaman, atau tautan kecil di dropdown lonceng. */
export function MarkAllReadButton({ role, disabled, variant = "button" }: MarkAllReadButtonProps) {
  const [pending, startTransition] = useTransition();
  return (
    <button
      type="button"
      disabled={disabled || pending}
      onClick={() => startTransition(() => markAllNotificationsReadAction(role))}
      className={cn(
        "font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        variant === "button"
          ? "rounded-control border-border bg-card text-body text-text-primary hover:bg-surface-muted h-11 border px-4.5"
          : "text-caption text-text-secondary hover:text-text-primary",
      )}
    >
      {pending ? "Marking…" : "Mark all as read"}
    </button>
  );
}
