import { io } from "next/cache";
import type { ReactNode } from "react";
import { AppShell } from "@/components/shared/app-shell";
import { signOutAction } from "@/features/auth";
import { getNotifications, NotificationBell } from "@/features/notification";

// Sementara: karyawan contoh dari Figma. Diganti user login begitu B-01 jalan.
export const SAMPLE_EMPLOYEE = {
  name: "Rina Anggraini",
  subtitle: "Marketing team",
  signOut: signOutAction,
};

type EmployeeShellProps = {
  breadcrumbs: { label: string; href?: string }[];
  children: ReactNode;
};

/** AppShell karyawan: user dan lonceng notifikasi. Dipakai semua halaman karyawan. */
export async function EmployeeShell({ breadcrumbs, children }: EmployeeShellProps) {
  // Jam dibaca per request (lonceng menampilkan "Today, 11:40"), bukan saat prerender
  await io();
  const notifications = await getNotifications("employee");
  return (
    <AppShell
      role="employee"
      user={SAMPLE_EMPLOYEE}
      breadcrumbs={breadcrumbs}
      notifications={
        <NotificationBell role="employee" notifications={notifications} now={new Date()} />
      }
    >
      {children}
    </AppShell>
  );
}
