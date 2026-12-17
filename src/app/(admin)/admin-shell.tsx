import { io } from "next/cache";
import type { ReactNode } from "react";
import { AppShell } from "@/components/shared/app-shell";
import { getApprovalQueue, requestSearchGroup } from "@/features/approval";
import { signOutAction } from "@/features/auth";
import { employeeSearchGroup, getEmployeeDirectory } from "@/features/employee";
import { getNotifications, NotificationBell } from "@/features/notification";

// Sementara: admin contoh dari Figma. Diganti user login begitu B-01 tersambung Supabase.
export const SAMPLE_ADMIN = {
  name: "Anggraini Putri",
  subtitle: "HR team",
  avatarSrc: "/sample/avatars/anggraini-putri.png",
  href: "/admin/profil",
  signOut: signOutAction,
};

type AdminShellProps = {
  breadcrumbs: { label: string; href?: string }[];
  /** Angka di menu samping, misalnya antrian approval */
  badges?: Record<string, number>;
  children: ReactNode;
};

/** AppShell admin dengan lonceng notifikasi (B-03) dan pencarian global. Bisa dipakai semua halaman admin. */
export async function AdminShell({ breadcrumbs, badges, children }: AdminShellProps) {
  // Jam dibaca per request (lonceng menampilkan "1 hour ago"), bukan saat prerender
  await io();
  const [notifications, directory, queue] = await Promise.all([
    getNotifications("admin"),
    getEmployeeDirectory(),
    getApprovalQueue(),
  ]);
  return (
    <AppShell
      role="admin"
      user={SAMPLE_ADMIN}
      breadcrumbs={breadcrumbs}
      badges={badges}
      searchGroups={[employeeSearchGroup(directory), requestSearchGroup(queue)]}
      notifications={
        <NotificationBell role="admin" notifications={notifications} now={new Date()} />
      }
    >
      {children}
    </AppShell>
  );
}
