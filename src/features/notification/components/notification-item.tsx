import Link from "next/link";
import { formatRelativeDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { AppNotification } from "../types";
import { NotificationIcon } from "./notification-icon";

type NotificationItemProps = {
  notification: AppNotification;
  now: Date;
  /** Versi ringkas untuk dropdown lonceng: tanpa ikon */
  compact?: boolean;
};

/** Satu notifikasi: ikon, pesan, waktu, dan titik merah kalau belum dibaca. */
export function NotificationItem({ notification, now, compact = false }: NotificationItemProps) {
  const body = (
    <>
      {compact ? null : <NotificationIcon kind={notification.kind} />}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-body text-text-primary">{notification.message}</p>
        <p className="text-caption text-text-secondary">
          {formatRelativeDateTime(notification.createdAt, now)}
        </p>
      </div>
      {notification.read ? null : (
        <span className="bg-surface-danger size-2 shrink-0 rounded-full">
          <span className="sr-only">Unread</span>
        </span>
      )}
    </>
  );
  // Halaman Notifications mengikuti Figma (item 72px, radius 20, padding 16). Dropdown lonceng lebih rapat.
  const className = cn(
    "flex items-center gap-3 transition-colors",
    compact ? "rounded-sm p-3" : "rounded-md p-4",
    notification.read
      ? "hover:bg-surface-muted"
      : "bg-surface-info-subtle hover:bg-surface-info-soft",
  );
  return notification.href ? (
    <Link href={notification.href} className={className}>
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
}
