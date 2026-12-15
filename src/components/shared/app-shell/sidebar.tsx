"use client";

import { Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { getNavSections, type AppRole } from "./nav-items";
import { SidebarNav } from "./sidebar-nav";
import { useSidebarCollapsed } from "./use-sidebar-collapsed";
import { UserCard, type ShellUser } from "./user-card";

type SidebarProps = {
  role: AppRole;
  badges?: Partial<Record<string, number>>;
  user: ShellUser;
  homeHref: string;
};

function Logo({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="collapsed:hidden flex h-9 items-center"
      aria-label="Cutiku, go to home"
    >
      <Image src="/logo.svg" alt="" width={120} height={36} priority />
    </Link>
  );
}

/** Menu samping. Desktop: selalu tampil. HP: buka-tutup lewat tombol menu. */
export function Sidebar({ role, badges, user, homeHref }: SidebarProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { collapsed, toggle } = useSidebarCollapsed();
  const ToggleIcon = collapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <>
      <div className="flex items-center justify-between px-5 pt-5 lg:hidden">
        <Logo href={homeHref} />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="rounded-control bg-surface-default text-icon-primary flex size-10 items-center justify-center"
        >
          <Menu className="size-5" strokeWidth={2.25} />
        </button>
      </div>

      {open ? (
        <button
          type="button"
          aria-label="Close menu"
          onClick={close}
          className="bg-surface-overlay fixed inset-0 z-40 lg:hidden"
        />
      ) : null}

      <aside
        data-sidebar-collapsed={collapsed}
        className={cn(
          "bg-background collapsed:w-24 fixed inset-y-0 left-0 z-50 flex w-73 shrink-0 flex-col justify-between gap-8 overflow-y-auto px-5 pt-5 pb-8 transition-[transform,width] lg:sticky lg:top-0 lg:h-screen lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col gap-6">
          <div className="collapsed:justify-center flex items-center justify-between">
            <Logo href={homeHref} />
            <button
              type="button"
              onClick={toggle}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-pressed={collapsed}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="rounded-control text-icon-secondary hover:text-icon-primary hidden size-10 items-center justify-center transition-colors lg:flex"
            >
              <ToggleIcon className="size-5" strokeWidth={2.25} aria-hidden />
            </button>
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="rounded-control text-icon-primary flex size-10 items-center justify-center lg:hidden"
            >
              <X className="size-5" strokeWidth={2.25} />
            </button>
          </div>
          <SidebarNav
            sections={getNavSections(role)}
            {...(badges ? { badges } : {})}
            onNavigate={close}
          />
        </div>
        <UserCard user={user} />
      </aside>
    </>
  );
}
