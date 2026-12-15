import type { TodayOverview } from "./types";

/**
 * Data dashboard admin hari ini (A-01).
 * Sementara pakai DATA CONTOH. Nanti diganti query Supabase, bentuk datanya tetap.
 */
export async function getTodayOverview(): Promise<TodayOverview> {
  return {
    today: new Date(2026, 11, 3),
    teamSize: 42,
    overdueAfterDays: 3,
    counts: { outOfOffice: 6, overdue: 2, queue: 4, cancellation: 0 },
    absentees: [
      {
        id: "1",
        name: "Bagus Santoso",
        department: "Marketing",
        avatarSrc: "/sample/avatars/bagus-santoso.png",
        kind: "annual",
        note: "sampai 4 Des 2026",
      },
      {
        id: "2",
        name: "Eka Putri",
        department: "Finance",
        avatarSrc: "/sample/avatars/eka-putri.png",
        kind: "sick",
        note: "Hari ini",
      },
      {
        id: "3",
        name: "Joko Susilo",
        department: "Engineering",
        avatarSrc: "/sample/avatars/joko-susilo.png",
        kind: "annual",
        note: "sampai 7 Des 2026",
      },
      {
        id: "4",
        name: "Andi Wijaya",
        department: "Marketing",
        avatarSrc: "/sample/avatars/andi-wijaya.png",
        kind: "late",
        note: "Datang 10.00",
      },
      {
        id: "5",
        name: "Citra Lestari",
        department: "Marketing",
        avatarSrc: "/sample/avatars/citra-lestari.png",
        kind: "wfh",
        note: "Hari ini",
      },
      {
        id: "6",
        name: "Lukman Hakim",
        department: "Engineering",
        avatarSrc: "/sample/avatars/lukman-hakim.png",
        kind: "wfh",
        note: "Hari ini",
      },
    ],
    nextInQueue: [
      {
        id: "q1",
        name: "Hendra Gunawan",
        avatarSrc: "/sample/avatars/bagus-santoso.png",
        subtitle: "Izin telat · 4 Des 2026",
        submittedLabel: "1 jam lalu",
      },
      {
        id: "q2",
        name: "Eka Putri",
        avatarSrc: "/sample/avatars/eka-putri.png",
        subtitle: "Finance",
        overdueDays: 4,
      },
      {
        id: "q3",
        name: "Citra Lestari",
        avatarSrc: "/sample/avatars/citra-lestari.png",
        subtitle: "Marketing",
        submittedLabel: "3 hari lalu",
      },
    ],
    attendanceWeek: [
      { day: "mon", label: "S", percent: 67, tone: "late" },
      { day: "tue", label: "S", percent: 100, tone: "present" },
      { day: "wed", label: "R", percent: 94, tone: "present" },
      { day: "thu", label: "K", percent: 22, tone: "absent" },
    ],
  };
}
