"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useId, useState } from "react";
import { SMOOTH } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { NavItem, NavLink } from "./nav-items";
import { NAV_ITEM_BASE, NAV_LABEL } from "./nav-styles";

type NavGroupProps = {
  item: NavItem & { children: NavLink[] };
  pathname: string;
  badges: Partial<Record<string, number>> | undefined;
  onNavigate: (() => void) | undefined;
  /** Sidebar mode ikon: sub-menu disembunyikan, header jadi tautan ke sub-menu pertama */
  collapsed: boolean;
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
        "text-body flex items-center justify-between rounded-sm py-2 pr-3 pl-14 whitespace-nowrap transition-colors",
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
export function NavGroup({ item, pathname, badges, onNavigate, collapsed }: NavGroupProps) {
  const Icon = item.icon;
  const groupActive = item.children.some((link) => link.href === pathname);
  const [open, setOpen] = useState(groupActive);
  // overflow-hidden hanya selama animasi buka-tutup, supaya shadow menu aktif tidak terpotong
  const [animating, setAnimating] = useState(false);
  const expanded = open && !collapsed;
  const listId = useId();

  const headerClass = cn(
    NAV_ITEM_BASE,
    "text-text-primary w-full px-3 text-left",
    collapsed && groupActive && "text-text-inverse shadow-raised bg-(image:--gradient-raised)",
  );
  const headerContent = (
    <>
      <Icon className="size-5 shrink-0" strokeWidth={2.25} aria-hidden />
      <span className={cn("flex-1", NAV_LABEL)}>{item.label}</span>
      <motion.span
        animate={{ rotate: open ? 0 : -90 }}
        transition={SMOOTH}
        className={cn("flex", NAV_LABEL)}
      >
        <ChevronDown className="size-4" strokeWidth={2.25} aria-hidden />
      </motion.span>
    </>
  );

  return (
    <div className="flex flex-col px-2 pb-2">
      {collapsed ? (
        <Link
          href={item.children[0]?.href ?? "#"}
          onClick={onNavigate}
          title={item.label}
          className={headerClass}
        >
          {headerContent}
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => {
            setAnimating(true);
            setOpen((value) => !value);
          }}
          aria-expanded={expanded}
          {...(expanded ? { "aria-controls": listId } : {})}
          className={headerClass}
        >
          {headerContent}
        </button>
      )}
      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            key="links"
            id={listId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={SMOOTH}
            onAnimationStart={() => setAnimating(true)}
            onAnimationComplete={() => setAnimating(false)}
            className={cn("flex flex-col gap-1 pt-1", animating && "overflow-hidden")}
          >
            {item.children.map((link) => (
              <SubLink
                key={link.href}
                link={link}
                active={pathname === link.href}
                badge={badges?.[link.href]}
                onNavigate={onNavigate}
              />
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
