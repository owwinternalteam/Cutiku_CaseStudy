"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { cn } from "@/lib/utils";
import { NavGroup } from "./nav-group";
import type { NavItem, NavSection } from "./nav-items";
import { NAV_ITEM_BASE as itemBase, NAV_LABEL as label } from "./nav-styles";

type SidebarNavProps = {
  sections: NavSection[];
  /** Angka di samping menu, dikunci pakai href. Contoh: { "/admin/antrian": 4 } */
  badges?: Partial<Record<string, number>>;
  onNavigate?: () => void;
  collapsed: boolean;
};

function NavEntry({
  item,
  pathname,
  badges,
  onNavigate,
  collapsed,
}: {
  item: NavItem;
  pathname: string;
  badges: SidebarNavProps["badges"];
  onNavigate: (() => void) | undefined;
  collapsed: boolean;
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
  return (
    <NavGroup
      item={{ ...item, children: item.children }}
      pathname={pathname}
      badges={badges}
      onNavigate={onNavigate}
      collapsed={collapsed}
    />
  );
}

function NavList({
  sections,
  badges,
  onNavigate,
  collapsed,
  pathname,
}: SidebarNavProps & { pathname: string }) {
  return (
    <nav aria-label="Main menu" className="flex flex-col gap-1">
      {sections.map((section, index) => (
        <div key={section.title ?? index} className="flex flex-col gap-1">
          {section.title ? (
            <p
              className={cn(
                "text-caption text-text-secondary ease-smooth collapsed:h-0 collapsed:pt-0 collapsed:pb-0 h-9 overflow-hidden px-5 pt-4 pb-1 transition-all duration-300",
                label,
              )}
            >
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
              collapsed={collapsed}
            />
          ))}
        </div>
      ))}
    </nav>
  );
}

function CurrentNavList(props: SidebarNavProps) {
  return <NavList {...props} pathname={usePathname()} />;
}

/**
 * Daftar menu samping. Menandai halaman aktif dari URL.
 * URL baru ada saat request, jadi dibungkus Suspense: saat prerender tampil menu tanpa item aktif.
 */
export function SidebarNav(props: SidebarNavProps) {
  return (
    <Suspense fallback={<NavList {...props} pathname="" />}>
      <CurrentNavList {...props} />
    </Suspense>
  );
}
