"use client";

import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { SegmentedTabs } from "@/components/shared/segmented-tabs";
import type { AppNotification } from "../types";
import { NotificationItem } from "./notification-item";

type Filter = "all" | "unread";

type NotificationListProps = {
  notifications: AppNotification[];
  now: Date;
  /** Teks state kosong; karyawan dan admin menerima jenis notifikasi berbeda */
  emptyDescription: string;
};

/** Daftar notifikasi dengan tab All / Unread (Figma 02, 02b, 08n). */
export function NotificationList({ notifications, now, emptyDescription }: NotificationListProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const unread = notifications.filter((n) => !n.read);
  const visible = filter === "all" ? notifications : unread;

  if (notifications.length === 0) {
    return <EmptyState title="No notifications yet" description={emptyDescription} />;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="self-start">
        <SegmentedTabs
          label="Show notifications"
          value={filter}
          onChange={setFilter}
          tabs={[
            { value: "all", label: "All" },
            { value: "unread", label: `Unread (${unread.length})` },
          ]}
        />
      </div>
      {visible.length === 0 ? (
        <EmptyState title="You're all caught up." description="No unread notifications." />
      ) : (
        <ul className="rounded-board bg-card flex flex-col gap-1 p-2">
          {visible.map((n) => (
            <li key={n.id}>
              <NotificationItem notification={n} now={now} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
