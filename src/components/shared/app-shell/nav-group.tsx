"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import type { NavItem, NavLink } from "./nav-items";
import { NAV_ITEM_BASE, NAV_LABEL } from "./nav-styles";

type NavGroupProps = {
  item: NavItem & { children: NavLink[] };
  pathname: string;
  badges: Partial<Record<string, number>> | undefined;
  onNavigate: (() => void) | undefined;
};

function SubLink({
  link,
  active,
  badge,
  onNavigate,
}: {
  link: NavLink;
  active: boolean;
  badge: number | undefined;
  onNavigate: (() => void) | undefined;
}) {
  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "text-body flex items-center justify-between rounded-sm py-2 pr-3 pl-14 transition-colors",
        active
          ? "text-text-inverse shadow-raised ml-7 bg-(image:--gradient-raised) pl-6"
          : "text-text-secondary hover:text-text-primary",
      )}
    >
      {link.label}
      {badge ? (
        <span className="bg-surface-default text-caption text-text-primary flex size-6 items-center justify-center rounded-xs">
          {badge}
        </span>
      ) : null}
    </Link>
  );
}

/** Menu yang punya sub-menu. Bisa dibuka-tutup; default terbuka kalau halaman aktif ada di dalamnya. */
export function NavGroup({ item, pathname, badges, onNavigate }: NavGroupProps) {
  const Icon = item.icon;
  const groupActive = item.children.some((link) => link.href === pathname);
  const [open, setOpen] = useState(groupActive);
  const listId = useId();

  return (
    <div className="collapsed:p-0 flex flex-col gap-1 rounded-md px-2 pb-2">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={listId}
        className={cn(NAV_ITEM_BASE, "text-text-primary collapsed:hidden px-3 text-left")}
      >
        <Icon className="size-5 shrink-0" strokeWidth={2.25} aria-hidden />
        <span className="flex-1">{item.label}</span>
        <ChevronDown
          className={cn("size-4 transition-transform", open ? "rotate-0" : "-rotate-90")}
          strokeWidth={2.25}
          aria-hidden
        />
      </button>
      {/* Mode ikon: sub-menu disembunyikan, ikon grup jadi tautan ke sub-menu pertama */}
      <Link
        href={item.children[0]?.href ?? "#"}
        onClick={onNavigate}
        title={item.label}
        className={cn(
          NAV_ITEM_BASE,
          "collapsed:flex hidden",
          groupActive && "text-text-inverse shadow-raised bg-(image:--gradient-raised)",
        )}
      >
        <Icon className="size-5 shrink-0" strokeWidth={2.25} aria-hidden />
        <span className="sr-only">{item.label}</span>
      </Link>
      <div id={listId} className={cn("flex flex-col gap-1", NAV_LABEL, !open && "hidden")}>
        {item.children.map((link) => (
          <SubLink
            key={link.href}
            link={link}
            active={pathname === link.href}
            badge={badges?.[link.href]}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  );
}
