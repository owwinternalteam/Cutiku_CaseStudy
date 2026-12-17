import { createNotification, getNotifications } from "@/features/notification";
import { toDateKey } from "@/lib/calendar";
import { overdueReminder } from "./approval-queue";
import { getApprovalQueue } from "./queries";

/** Sudah ada pengingat antrian untuk admin hari ini? Dicek dari notifikasi yang tersimpan */
async function remindedToday(today: string): Promise<boolean> {
  const notifications = await getNotifications("admin");
  return notifications.some(
    (n) => n.kind === "approval_reminder" && toDateKey(n.createdAt) === today,
  );
}

/**
 * Pengingat ke admin untuk pengajuan yang menunggu melewati batas hari kerja (A-05).
 * Sementara dijalankan saat admin membuka halaman admin, paling banyak sekali sehari.
 * Nanti jadi job terjadwal harian di server, isi pesannya tetap.
 */
export async function sendOverdueReminder(): Promise<void> {
  if (await remindedToday(toDateKey(new Date()))) return;
  const queue = await getApprovalQueue();
  const message = overdueReminder(queue.requests, queue);
  if (!message) return;
  await createNotification("admin", {
    kind: "approval_reminder",
    message,
    href: "/admin/antrian?filter=overdue",
  });
}
