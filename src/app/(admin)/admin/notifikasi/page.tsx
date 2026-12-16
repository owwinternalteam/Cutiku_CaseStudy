import { io } from "next/cache";
import { PageHeader } from "@/components/shared/page-header";
import { getNotifications, MarkAllReadButton, NotificationList } from "@/features/notification";
import { AdminShell } from "@/app/(admin)/admin-shell";

/** Notifikasi in-app admin HR (B-03, Figma 08n): pengajuan baru, permintaan batal, pengingat. */
export default async function AdminNotificationsPage() {
  await io();
  const notifications = await getNotifications("admin");
  return (
    <AdminShell breadcrumbs={[{ label: "Notifications" }]}>
      <PageHeader
        title="Notifications"
        description="New requests, cancellation requests and reminders."
        actions={<MarkAllReadButton role="admin" disabled={notifications.every((n) => n.read)} />}
      />
      <NotificationList
        notifications={notifications}
        now={new Date()}
        emptyDescription="New requests and reminders will appear here."
      />
    </AdminShell>
  );
}
