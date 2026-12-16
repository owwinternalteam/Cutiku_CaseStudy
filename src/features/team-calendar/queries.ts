import type { TeamToday, UpcomingHoliday } from "./types";

// Sementara pakai DATA CONTOH dari Figma 03 (tim Marketing, Desember 2026).
// Nanti diganti query Supabase, bentuk datanya tetap.

/** Rekan satu tim yang cuti, telat, atau WFH hari ini (tanpa karyawan yang login). */
export async function getTeamToday(): Promise<TeamToday> {
  return {
    teamName: "Marketing",
    members: [
      { id: "bagus", name: "Bagus Santoso", kind: "leave" },
      { id: "citra", name: "Citra Lestari", kind: "wfh" },
      { id: "andi", name: "Andi Wijaya", kind: "late", note: "Arrives 10:00" },
    ],
  };
}

/** Libur nasional dan cuti bersama terdekat, maksimal 3. */
export async function getUpcomingHolidays(): Promise<UpcomingHoliday[]> {
  return [
    { id: "h-1", name: "Christmas collective leave", date: new Date(2026, 11, 24) },
    { id: "h-2", name: "Christmas Day", date: new Date(2026, 11, 25) },
    { id: "h-3", name: "New Year 2027", date: new Date(2027, 0, 1) },
  ];
}
