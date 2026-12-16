import { Bell, Search } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export type Crumb = { label: string; href?: string };

type TopbarProps = {
  breadcrumbs: Crumb[];
  /** Lonceng notifikasi dari fitur notifikasi. Tanpa ini, tampil lonceng statis */
  notifications?: ReactNode;
};

/** Baris atas: breadcrumb, kotak cari, dan notifikasi. */
export function Topbar({ breadcrumbs, notifications }: TopbarProps) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-3 lg:px-12">
      <nav aria-label="Breadcrumb" className="hidden sm:block">
        <ol className="text-body text-text-secondary flex items-center gap-2">
          {breadcrumbs.map((crumb, index) => {
            const last = index === breadcrumbs.length - 1;
            return (
              <li key={crumb.label} className="flex items-center gap-2">
                {crumb.href && !last ? (
                  <Link href={crumb.href} className="hover:text-text-primary">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={last ? "text-text-primary" : undefined}>{crumb.label}</span>
                )}
                {last ? null : <span aria-hidden>/</span>}
              </li>
            );
          })}
        </ol>
      </nav>
      <div className="flex flex-1 items-center justify-end gap-3">
        <label className="rounded-control bg-surface-default text-body text-text-placeholder flex h-10 w-full max-w-70 items-center gap-2 px-3">
          <Search className="text-icon-secondary size-5" strokeWidth={2.25} aria-hidden />
          <span className="sr-only">Cari</span>
          <input
            type="search"
            placeholder="Search…"
            className="text-text-primary placeholder:text-text-placeholder min-w-0 flex-1 bg-transparent outline-none"
          />
          <kbd className="text-caption hidden sm:inline">⌘K</kbd>
        </label>
        {notifications ?? (
          <button
            type="button"
            aria-label="Notifications"
            className="rounded-control bg-surface-default text-icon-primary flex size-10 shrink-0 items-center justify-center"
          >
            <Bell className="size-5" strokeWidth={2.25} />
          </button>
        )}
      </div>
    </div>
  );
}
