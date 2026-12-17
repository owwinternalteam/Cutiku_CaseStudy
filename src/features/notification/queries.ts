import type { AppRole } from "@/components/shared/app-shell";
import type { AppNotification } from "./types";

// DATA CONTOH dari Figma 02 (Rina) dan 08n (admin HR). Status "sudah dibaca" disimpan di memori
// server supaya tombol "Mark all as read" bisa dicoba; diganti tabel `notifications` + RLS nanti.
const readIds = new Set(["n-4", "n-5", "a-4", "a-5"]);

function minutesAgo(minutes: number) {
  return new Date(Date.now() - minutes * 60_000);
}

function at(daysAgo: number, hours: number, minutes: number) {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo, hours, minutes);
}

function employeeSample(): Omit<AppNotification, "read">[] {
  return [
    {
      id: "n-1",
      kind: "balance_adjusted",
      message:
        "HR added 1 day to your annual leave (“Overtime on product launch”). You now have 6 days.",
      createdAt: at(0, 11, 40),
    },
    {
      id: "n-2",
      kind: "cancellation_sent",
      message:
        "Cancellation request for leave 23–24 Dec 2026 sent. Your leave still applies until HR decides.",
      createdAt: at(1, 11, 30),
      href: "/riwayat/req-2",
    },
    {
      id: "n-3",
      kind: "request_approved",
      message: "WFH on 8 Dec 2026 approved.",
      createdAt: new Date(2026, 11, 1, 15, 20),
      href: "/riwayat/req-3",
    },
    {
      id: "n-4",
      kind: "request_submitted",
      message: "Annual leave request for 17–18 Dec 2026 sent. We'll let you know once HR decides.",
      createdAt: new Date(2026, 10, 30, 16, 20),
      href: "/riwayat/req-1",
    },
    {
      id: "n-5",
      kind: "request_approved",
      message: "Late arrival on 25 Nov 2026 approved. 0.5 day deducted from your balance.",
      createdAt: new Date(2026, 10, 25, 8, 10),
      href: "/riwayat/req-4",
    },
  ];
}

function adminSample(): Omit<AppNotification, "read">[] {
  return [
    {
      id: "a-1",
      kind: "late_requested",
      message: "Hendra Gunawan requested late arrival on 4 Dec 2026 (0.5 day).",
      createdAt: minutesAgo(60),
      href: "/admin/antrian",
    },
    {
      id: "a-2",
      kind: "cancellation_requested",
      message: "Rina Anggraini requested to cancel approved leave 23–24 Dec 2026.",
      createdAt: minutesAgo(120),
      href: "/admin/antrian",
    },
    {
      id: "a-3",
      kind: "approval_reminder",
      message: "2 requests have been waiting more than 2 workdays.",
      createdAt: minutesAgo(300),
      href: "/admin/antrian",
    },
    {
      id: "a-4",
      kind: "request_submitted",
      message: "Rina Anggraini requested annual leave 17–18 Dec 2026 (2 days).",
      createdAt: new Date(2026, 10, 30, 16, 20),
    },
    {
      id: "a-5",
      kind: "sick_requested",
      message:
        "Sari Dewanti requested sick leave 30 Nov – 2 Dec 2026 (3 days). Doctor's note attached.",
      createdAt: new Date(2026, 10, 29, 7, 45),
    },
  ];
}

const SAMPLE: Record<AppRole, () => Omit<AppNotification, "read">[]> = {
  employee: employeeSample,
  admin: adminSample,
};

// Notifikasi baru dari aksi di aplikasi (keputusan admin), disimpan di memori server
const CREATED: { role: AppRole; notification: Omit<AppNotification, "read"> }[] = [];

function allFor(role: AppRole): Omit<AppNotification, "read">[] {
  const created = CREATED.filter((entry) => entry.role === role).map((entry) => entry.notification);
  return [...created, ...SAMPLE[role]()];
}

/** Notifikasi user yang login (karyawan atau admin), terbaru dulu. */
export async function getNotifications(role: AppRole): Promise<AppNotification[]> {
  return allFor(role).map((n) => ({ ...n, read: readIds.has(n.id) }));
}

/**
 * Kirim notifikasi in-app ke satu role (B-03), misalnya hasil keputusan admin ke karyawan.
 * Sementara ke memori server; nanti INSERT ke tabel `notifications` untuk user tujuan.
 */
export async function createNotification(
  role: AppRole,
  notification: Pick<AppNotification, "kind" | "message" | "href">,
): Promise<void> {
  CREATED.unshift({
    role,
    notification: { ...notification, id: `new-${CREATED.length + 1}`, createdAt: new Date() },
  });
}

/** Tandai semua sudah dibaca (contoh). Dipanggil dari server action. */
export async function markAllNotificationsRead(role: AppRole): Promise<void> {
  for (const n of allFor(role)) readIds.add(n.id);
}
