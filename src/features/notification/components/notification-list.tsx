"use client";

import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { SegmentedTabs } from "@/components/shared/segmented-tabs";
import type { AppNotification } from "../types";
import { NotificationItem } from "./notification-item";

type Filter = "all" | "unread";

/** Daftar notifikasi dengan tab All / Unread (Figma 02, 02b). */
export function NotificationList({
  notifications,
  now,
}: {
  notifications: AppNotification[];
  now: Date;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const unread = notifications.filter((n) => !n.read);
  const visible = filter === "all" ? notifications : unread;

  if (notifications.length === 0) {
    return (
      <EmptyState
        title="No notifications yet"
        description="Updates on your requests will appear here."
      />
    );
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
