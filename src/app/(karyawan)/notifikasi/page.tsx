import { io } from "next/cache";
import { PageHeader } from "@/components/shared/page-header";
import { getNotifications, MarkAllReadButton, NotificationList } from "@/features/notification";
import { EmployeeShell } from "@/app/(karyawan)/employee-shell";

/** Notifikasi in-app karyawan (B-03). */
export default async function NotificationsPage() {
  await io();
  const notifications = await getNotifications("employee");
  return (
    <EmployeeShell breadcrumbs={[{ label: "Notifications" }]}>
      <PageHeader
        title="Notifications"
        description="Updates on your requests and balance."
        actions={
          <MarkAllReadButton role="employee" disabled={notifications.every((n) => n.read)} />
        }
      />
      <NotificationList
        notifications={notifications}
        now={new Date()}
        emptyDescription="Updates on your requests will appear here."
      />
    </EmployeeShell>
  );
}
