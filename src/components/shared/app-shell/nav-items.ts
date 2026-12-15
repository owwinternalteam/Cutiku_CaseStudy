import { CalendarCheck, LayoutGrid, Plane, Users, type LucideIcon } from "lucide-react";

export type NavLink = { label: string; href: string; badge?: number };

export type NavItem = {
  label: string;
  icon: LucideIcon;
  href?: string;
  /** Sub-menu. Kalau ada, item jadi grup */
  children?: NavLink[];
};

export type NavSection = { title?: string; items: NavItem[] };

export type AppRole = "admin" | "employee";

const ADMIN_NAV: NavSection[] = [
  {
    title: "Orang",
    items: [{ label: "Karyawan", icon: Users, href: "/admin/karyawan" }],
  },
  {
    title: "Cuti & izin",
    items: [
      {
        label: "Cuti & izin",
        icon: Plane,
        children: [
          { label: "Ringkasan", href: "/admin" },
          { label: "Kalender", href: "/admin/kalender" },
          { label: "Persetujuan", href: "/admin/antrian" },
          { label: "Kebijakan cuti", href: "/admin/kebijakan" },
          { label: "Hari libur", href: "/admin/hari-libur" },
          { label: "Rekap", href: "/admin/rekap" },
        ],
      },
    ],
  },
];

const EMPLOYEE_NAV: NavSection[] = [
  {
    items: [
      { label: "Beranda", icon: LayoutGrid, href: "/" },
      { label: "Riwayat", icon: CalendarCheck, href: "/riwayat" },
    ],
  },
];

export function getNavSections(role: AppRole): NavSection[] {
  return role === "admin" ? ADMIN_NAV : EMPLOYEE_NAV;
}
