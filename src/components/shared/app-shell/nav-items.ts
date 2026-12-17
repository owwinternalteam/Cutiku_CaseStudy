import {
  Bell,
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  History,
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
  /** Ada di desain tapi fiturnya belum dibuat: tampil non-aktif dengan label "Soon" */
  soon?: true;
};

export type NavSection = { title?: string; items: NavItem[] };

export type AppRole = "admin" | "employee";

// Susunan mengikuti sidebar Figma. Yang di luar scope PRD ditandai `soon`.
const ADMIN_NAV: NavSection[] = [
  { items: [{ label: "Dashboard", icon: LayoutGrid, soon: true }] },
  {
    title: "People",
    items: [
      { label: "Employees", icon: Users, href: "/admin/karyawan" },
      { label: "Attendance", icon: CalendarCheck, soon: true },
    ],
  },
  {
    title: "Time off",
    items: [
      {
        label: "Time off",
        icon: Plane,
        children: [
          { label: "Overview", href: "/admin" },
          { label: "Calendar", href: "/admin/kalender" },
          { label: "Approvals", href: "/admin/antrian" },
          { label: "Leave policy", href: "/admin/kebijakan" },
          { label: "Holidays", href: "/admin/hari-libur" },
          { label: "Reports", href: "/admin/rekap" },
        ],
      },
      { label: "Payroll", icon: Wallet, soon: true },
    ],
  },
  {
    title: "Talent",
    items: [
      { label: "Performance", icon: TrendingUp, soon: true },
      { label: "Recruitment", icon: UserPlus, soon: true },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "Documents", icon: Files, soon: true },
      { label: "Settings", icon: Settings, soon: true },
    ],
  },
];

const EMPLOYEE_NAV: NavSection[] = [
  {
    items: [
      { label: "Home", icon: LayoutGrid, href: "/" },
      { label: "Request leave", icon: ClipboardList, href: "/pengajuan/baru" },
      { label: "History", icon: History, href: "/riwayat" },
      { label: "Team calendar", icon: CalendarDays, href: "/kalender" },
      { label: "Notifications", icon: Bell, href: "/notifikasi" },
    ],
  },
];

export function getNavSections(role: AppRole): NavSection[] {
  return role === "admin" ? ADMIN_NAV : EMPLOYEE_NAV;
}
