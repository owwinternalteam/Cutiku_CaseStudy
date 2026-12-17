import { createNotification } from "@/features/notification";
import { toDateKey } from "@/lib/calendar";
import { overdueReminder } from "./approval-queue";
import { getApprovalQueue } from "./queries";

// Tanggal yang sudah dikirimi pengingat, supaya maksimal satu pengingat per hari
const remindedOn = new Set<string>();

/**
 * Pengingat ke admin untuk pengajuan yang menunggu melewati batas hari kerja (A-05).
 * Sementara dijalankan saat admin membuka halaman admin, paling banyak sekali sehari.
 * Nanti jadi job terjadwal harian di server, isi pesannya tetap.
 */
export async function sendOverdueReminder(): Promise<void> {
  const today = toDateKey(new Date());
  if (remindedOn.has(today)) return;
  remindedOn.add(today);
  const queue = await getApprovalQueue();
  const message = overdueReminder(queue.requests, queue);
  if (!message) return;
  await createNotification("admin", {
    kind: "approval_reminder",
    message,
    href: "/admin/antrian?filter=overdue",
  });
}
