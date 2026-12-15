import {
  CalendarCheck,
  Files,
  LayoutGrid,
  Plane,
  Settings,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type NavLink = { label: string; href: string; badge?: number };

export type NavItem = {
  label: string;
  icon: LucideIcon;
  href?: string;
  /** Sub-menu. Kalau ada, item jadi grup */
  children?: NavLink[];
  /** Ada di desain tapi fiturnya belum dibuat: tampil non-aktif dengan label "Segera" */
  soon?: true;
};

export type NavSection = { title?: string; items: NavItem[] };

export type AppRole = "admin" | "employee";

// Susunan mengikuti sidebar Figma. Yang di luar scope PRD ditandai `soon`.
const ADMIN_NAV: NavSection[] = [
  { items: [{ label: "Dasbor", icon: LayoutGrid, soon: true }] },
  {
    title: "Orang",
    items: [
      { label: "Karyawan", icon: Users, href: "/admin/karyawan" },
      { label: "Kehadiran", icon: CalendarCheck, soon: true },
    ],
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
      { label: "Penggajian", icon: Wallet, soon: true },
    ],
  },
  {
    title: "Talenta",
    items: [
      { label: "Kinerja", icon: TrendingUp, soon: true },
      { label: "Rekrutmen", icon: UserPlus, soon: true },
    ],
  },
  {
    title: "Perusahaan",
    items: [
      { label: "Dokumen", icon: Files, soon: true },
      { label: "Pengaturan", icon: Settings, soon: true },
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
