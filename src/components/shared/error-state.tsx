"use client";

import { LockKeyhole, TriangleAlert, WifiOff, type LucideIcon } from "lucide-react";
import { EmptyState } from "./empty-state";

type ErrorKind = "network" | "server" | "session";

type ErrorCopy = { icon: LucideIcon; title: string; description: string };

// Belum ada di Figma/PRD: copy sementara, perlu dikonfirmasi.
const COPY: Record<ErrorKind, ErrorCopy> = {
  network: {
    icon: WifiOff,
    title: "You're offline",
    description: "Check your internet connection and try again.",
  },
  server: {
    icon: TriangleAlert,
    title: "Something went wrong",
    description: "We couldn't load this page. Please try again in a moment.",
  },
  session: {
    icon: LockKeyhole,
    title: "Your session has expired",
    description: "Please log in again to continue.",
  },
};

const LOGIN_PATH = "/login";

type ErrorStateProps = {
  kind: ErrorKind;
  /** Dipanggil tombol "Try again" (koneksi dan server), misalnya `reset` dari error.tsx */
  onRetry?: () => void;
};

/** Papan error umum: koneksi putus, server gagal, atau sesi habis (arahkan login ulang). */
export function ErrorState({ kind, onRetry }: ErrorStateProps) {
  const { icon, title, description } = COPY[kind];
  const action =
    kind === "session"
      ? { label: "Log in again", href: LOGIN_PATH }
      : onRetry && { label: "Try again", onClick: onRetry };

  return (
    <div role="alert">
      <EmptyState
        title={title}
        description={description}
        icon={icon}
        iconTone="danger"
        action={action}
      />
    </div>
  );
}
