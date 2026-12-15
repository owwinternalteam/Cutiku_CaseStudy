"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavItem, NavLink, NavSection } from "./nav-items";

type SidebarNavProps = {
  sections: NavSection[];
  /** Angka di samping menu, dikunci pakai href. Contoh: { "/admin/antrian": 4 } */
  badges?: Partial<Record<string, number>>;
  onNavigate?: () => void;
};

const itemBase =
  "flex items-center gap-6 rounded-md px-5 py-4 text-body text-text-secondary transition-colors hover:text-text-primary collapsed:justify-center collapsed:px-0";
/** Teks yang disembunyikan saat sidebar mode ikon */
const label = "collapsed:hidden";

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
        "text-body collapsed:hidden flex items-center justify-between rounded-sm py-2 pr-3 pl-14 transition-colors",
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

function NavEntry({
  item,
  pathname,
  badges,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  badges: SidebarNavProps["badges"];
  onNavigate: (() => void) | undefined;
}) {
  const Icon = item.icon;
  if (item.soon) {
    return (
      <span
        aria-disabled="true"
        title={`${item.label} (not available yet)`}
        className={cn(itemBase, "text-text-placeholder hover:text-text-placeholder cursor-default")}
      >
        <Icon className="size-5 shrink-0" strokeWidth={2.25} aria-hidden />
        <span className={cn("flex-1", label)}>{item.label}</span>
        <span className={cn("text-caption", label)}>Soon</span>
      </span>
    );
  }
  if (!item.children) {
    return (
      <Link href={item.href ?? "#"} onClick={onNavigate} title={item.label} className={itemBase}>
        <Icon className="size-5 shrink-0" strokeWidth={2.25} aria-hidden />
        <span className={label}>{item.label}</span>
      </Link>
    );
  }
  const groupActive = item.children.some((link) => link.href === pathname);
  return (
    <div className="collapsed:p-0 flex flex-col gap-1 rounded-md px-2 pb-2">
      {/* Mode ikon: header grup jadi tautan ke sub-menu pertama */}
      <Link
        href={item.children[0]?.href ?? "#"}
        onClick={onNavigate}
        title={item.label}
        className={cn(
          itemBase,
          "text-text-primary px-3",
          groupActive &&
            "collapsed:text-text-inverse collapsed:shadow-raised collapsed:bg-(image:--gradient-raised)",
        )}
      >
        <Icon className="size-5 shrink-0" strokeWidth={2.25} aria-hidden />
        <span className={cn("flex-1", label)}>{item.label}</span>
        <ChevronDown className={cn("size-4", label)} strokeWidth={2.25} aria-hidden />
      </Link>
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
  );
}

/** Daftar menu samping. Menandai halaman aktif dari URL. */
export function SidebarNav({ sections, badges, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main menu" className="flex flex-col gap-1">
      {sections.map((section, index) => (
        <div key={section.title ?? index} className="flex flex-col gap-1">
          {section.title ? (
            <p className={cn("text-caption text-text-secondary px-5 pt-4 pb-1", label)}>
              {section.title}
            </p>
          ) : null}
          {section.items.map((item) => (
            <NavEntry
              key={item.label}
              item={item}
              pathname={pathname}
              badges={badges}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      ))}
    </nav>
  );
}
