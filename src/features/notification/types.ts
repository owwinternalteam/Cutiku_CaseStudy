/** Jenis notifikasi in-app (B-03). Menentukan ikon dan warnanya. */
export type NotificationKind =
  | "request_submitted"
  | "request_approved"
  | "request_rejected"
  | "cancellation_sent"
  | "balance_adjusted"
  // Untuk admin (Figma 08n)
  | "late_requested"
  | "sick_requested"
  | "cancellation_requested"
  | "approval_reminder";

export type AppNotification = {
  id: string;
  kind: NotificationKind;
  message: string;
  createdAt: Date;
  read: boolean;
  /** Halaman tujuan saat diklik, misalnya detail pengajuan */
  href?: string;
};
