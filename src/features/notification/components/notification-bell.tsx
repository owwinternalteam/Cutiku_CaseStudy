"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import type { AppRole } from "@/components/shared/app-shell";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { AppNotification } from "../types";
import { MarkAllReadButton } from "./mark-all-read-button";
import { NotificationItem } from "./notification-item";

type NotificationBellProps = { role: AppRole; notifications: AppNotification[]; now: Date };

const ALL_NOTIFICATIONS_HREF: Record<AppRole, string> = {
  employee: "/notifikasi",
  admin: "/admin/notifikasi",
};

/** Lonceng di baris atas: titik merah kalau ada yang belum dibaca, panel 5 terbaru (Figma 03e). */
export function NotificationBell({ role, notifications, now }: NotificationBellProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;
  return (
    <Popover>
      <PopoverTrigger
        aria-label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications"}
        className="rounded-control bg-surface-default text-icon-primary focus-visible:ring-ring relative flex size-10 shrink-0 items-center justify-center focus-visible:ring-2 focus-visible:outline-none"
      >
        <Bell className="size-5" strokeWidth={2.25} aria-hidden />
        {unreadCount > 0 ? (
          <span
            aria-hidden
            className="bg-surface-danger absolute top-2 right-2 size-2 rounded-full"
          />
        ) : null}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="shadow-bar flex w-96 max-w-[calc(100vw-2rem)] flex-col gap-1 p-2"
      >
        <div className="flex items-center justify-between px-3 py-2">
          <p className="text-body text-text-primary font-medium">Notifications</p>
          <MarkAllReadButton role={role} disabled={unreadCount === 0} variant="link" />
        </div>
        {notifications.length === 0 ? (
          <p className="text-body text-text-secondary px-3 py-6 text-center">
            No notifications yet
          </p>
        ) : (
          <ul className="flex flex-col gap-1">
            {notifications.slice(0, 5).map((n) => (
              <li key={n.id}>
                <NotificationItem notification={n} now={now} compact />
              </li>
            ))}
          </ul>
        )}
        <Link
          href={ALL_NOTIFICATIONS_HREF[role]}
          className="text-caption text-text-primary hover:bg-surface-muted rounded-sm py-2.5 text-center font-medium transition-colors"
        >
          View all notifications
        </Link>
      </PopoverContent>
    </Popover>
  );
}
