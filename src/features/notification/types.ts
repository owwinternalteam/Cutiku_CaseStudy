/** Jenis notifikasi in-app (B-03). Menentukan ikon dan warnanya. */
export type NotificationKind =
  | "request_submitted"
  | "request_approved"
  | "request_rejected"
  | "cancellation_sent"
  | "balance_adjusted";

export type AppNotification = {
  id: string;
  kind: NotificationKind;
  message: string;
  createdAt: Date;
  read: boolean;
  /** Halaman tujuan saat diklik, misalnya detail pengajuan */
  href?: string;
};
