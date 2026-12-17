import { io } from "next/cache";
import type { ReactNode } from "react";
import { AppShell } from "@/components/shared/app-shell";
import { sendOverdueReminder } from "@/features/approval";
import { signOutAction } from "@/features/auth";
import { getNotifications, NotificationBell } from "@/features/notification";

// Sementara: admin contoh dari Figma. Diganti user login begitu B-01 tersambung Supabase.
export const SAMPLE_ADMIN = {
  name: "Anggraini Putri",
  subtitle: "HR team",
  avatarSrc: "/sample/avatars/anggraini-putri.png",
  href: "/admin/profil",
};

type AdminShellProps = {
  breadcrumbs: { label: string; href?: string }[];
  /** Angka di menu samping, misalnya antrian approval */
  badges?: Record<string, number>;
  children: ReactNode;
};

/** AppShell admin dengan lonceng notifikasi (B-03). Bisa dipakai semua halaman admin. */
export async function AdminShell({ breadcrumbs, badges, children }: AdminShellProps) {
  // Jam dibaca per request (lonceng menampilkan "1 hour ago"), bukan saat prerender
  await io();
  await sendOverdueReminder();
  const notifications = await getNotifications("admin");
  return (
    <AppShell
      role="admin"
      user={SAMPLE_ADMIN}
      breadcrumbs={breadcrumbs}
      badges={badges}
      signOutAction={signOutAction}
      notifications={
        <NotificationBell role="admin" notifications={notifications} now={new Date()} />
      }
    >
      {children}
    </AppShell>
  );
}
