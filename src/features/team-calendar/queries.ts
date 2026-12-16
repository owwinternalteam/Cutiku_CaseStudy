import type {
  TeamAbsence,
  TeamAbsenceType,
  TeamCalendar,
  TeamCalendarHoliday,
  TeamMember,
  TeamToday,
  UpcomingHoliday,
} from "./types";

// Sementara pakai DATA CONTOH dari Figma 03 dan 07 (tim Marketing, Desember 2026).
// Nanti diganti query Supabase, bentuk datanya tetap.

const TEAM_NAME = "Marketing";

const HOLIDAYS: (UpcomingHoliday & { note?: string })[] = [
  {
    id: "h-1",
    name: "Christmas collective leave",
    date: new Date(2026, 11, 24),
    note: "Deducts 1 day annual leave",
  },
  { id: "h-2", name: "Christmas Day", date: new Date(2026, 11, 25) },
  { id: "h-3", name: "New Year 2027", date: new Date(2027, 0, 1) },
];

const MEMBERS: TeamMember[] = [
  ["rina", "Rina Anggraini"],
  ["bagus", "Bagus Santoso"],
  ["citra", "Citra Lestari"],
  ["andi", "Andi Wijaya"],
  ["dewi", "Dewi Kartika"],
  ["fajar", "Fajar Nugraha"],
  ["gita", "Gita Permata"],
  ["hendra", "Hendra Gunawan"],
].map(([id = "", name = ""]) => ({ id, name, subtitle: id === "rina" ? "You" : TEAM_NAME }));

// [anggota, jenis, tanggal mulai, tanggal selesai (Desember 2026), pending?]
// Data Rina sama dengan riwayat pengajuannya (req-1, req-2, req-3).
const ABSENCES: [string, TeamAbsenceType, number, number, boolean?][] = [
  ["bagus", "leave", 1, 4],
  ["citra", "wfh", 2, 3],
  ["andi", "late", 3, 3],
  ["rina", "wfh", 8, 8],
  ["andi", "wfh", 8, 8],
  ["dewi", "leave", 9, 10],
  ["fajar", "wfh", 10, 10],
  ["dewi", "wfh", 14, 14],
  ["citra", "wfh", 15, 15],
  ["andi", "leave", 16, 18],
  ["dewi", "leave", 16, 17],
  ["fajar", "leave", 16, 16],
  ["fajar", "wfh", 17, 17],
  ["rina", "leave", 17, 18, true],
  ["gita", "leave", 21, 22],
  ["rina", "leave", 23, 24],
  ["bagus", "wfh", 28, 28],
  ["hendra", "early", 28, 28],
  ["citra", "leave", 29, 30],
];

/** Rekan satu tim yang cuti, telat, atau WFH hari ini (tanpa karyawan yang login). */
export async function getTeamToday(): Promise<TeamToday> {
  return {
    teamName: TEAM_NAME,
    members: [
      { id: "bagus", name: "Bagus Santoso", kind: "leave" },
      { id: "citra", name: "Citra Lestari", kind: "wfh" },
      { id: "andi", name: "Andi Wijaya", kind: "late", note: "Arrives 10:00" },
    ],
  };
}

/** Libur nasional dan cuti bersama terdekat, maksimal 3. */
export async function getUpcomingHolidays(): Promise<UpcomingHoliday[]> {
  return HOLIDAYS.slice(0, 3).map(({ id, name, date }) => ({ id, name, date }));
}

/** Anggota tim, jadwal cuti/telat/WFH mereka, dan libur di bulan `month` (K-09). */
export async function getTeamCalendar(month: Date): Promise<TeamCalendar> {
  const inMonth = (date: Date) =>
    date.getFullYear() === month.getFullYear() && date.getMonth() === month.getMonth();
  const absences: TeamAbsence[] = ABSENCES.map(([memberId, type, start, end, pending], i) => ({
    id: `abs-${i + 1}`,
    memberId,
    type,
    start: new Date(2026, 11, start),
    end: new Date(2026, 11, end),
    pending,
  }));
  const holidays: TeamCalendarHoliday[] = HOLIDAYS.map(({ date, name, note }) => ({
    date,
    name,
    note,
  }));
  return {
    teamName: TEAM_NAME,
    members: MEMBERS,
    absences: absences.filter((absence) => inMonth(absence.start) || inMonth(absence.end)),
    holidays: holidays.filter((holiday) => inMonth(holiday.date)),
  };
}
