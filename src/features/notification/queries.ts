import type { AppNotification } from "./types";

// DATA CONTOH dari Figma 02 (Rina). Status "sudah dibaca" disimpan di memori server
// supaya tombol "Mark all as read" bisa dicoba; diganti tabel `notifications` + RLS nanti.
const readIds = new Set(["n-4", "n-5"]);

function at(daysAgo: number, hours: number, minutes: number) {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo, hours, minutes);
}

function sample(): Omit<AppNotification, "read">[] {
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

/** Notifikasi karyawan yang login, terbaru dulu. */
export async function getNotifications(): Promise<AppNotification[]> {
  return sample().map((n) => ({ ...n, read: readIds.has(n.id) }));
}

/** Tandai semua sudah dibaca (contoh). Dipanggil dari server action. */
export async function markAllNotificationsRead(): Promise<void> {
  for (const n of sample()) readIds.add(n.id);
}
