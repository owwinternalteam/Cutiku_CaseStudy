import type { ReactNode } from "react";
import type { AppRole } from "./nav-items";
import type { SearchGroup } from "./search-items";
import { Sidebar } from "./sidebar";
import { Topbar, type Crumb } from "./topbar";
import type { ShellUser } from "./user-card";

type AppShellProps = {
  role: AppRole;
  user: ShellUser;
  breadcrumbs: Crumb[];
  /** Angka di menu, dikunci pakai href. Contoh: { "/admin/antrian": 4 } */
  badges?: Partial<Record<string, number>>;
  /** Lonceng notifikasi di baris atas (dari `features/notification`) */
  notifications?: ReactNode;
  /** Hasil pencarian global selain halaman (karyawan, pengajuan) */
  searchGroups?: SearchGroup[];
  children: ReactNode;
};

/** Kerangka halaman: menu samping per role, baris atas, dan isi halaman. */
export function AppShell({
  role,
  user,
  breadcrumbs,
  badges,
  notifications,
  searchGroups = [],
  children,
}: AppShellProps) {
  return (
    <div className="bg-background flex min-h-screen flex-col lg:flex-row">
      <Sidebar
        role={role}
        user={user}
        homeHref={role === "admin" ? "/admin" : "/"}
        {...(badges ? { badges } : {})}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          breadcrumbs={breadcrumbs}
          role={role}
          searchGroups={searchGroups}
          notifications={notifications}
        />
        <main className="flex flex-col gap-6 px-5 pt-6 pb-12 lg:px-12">{children}</main>
      </div>
    </div>
  );
}
