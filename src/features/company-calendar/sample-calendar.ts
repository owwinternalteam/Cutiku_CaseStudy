import type { CompanyAbsence, CompanyAbsenceType, CompanyEmployee } from "./types";

/** [id, nama, tim, jabatan] */
const PEOPLE: [string, string, string, string][] = [
  ["rina", "Rina Anggraini", "Marketing", "Content Lead"],
  ["andi", "Andi Wijaya", "Marketing", "Graphic Designer"],
  ["bagus", "Bagus Santoso", "Marketing", "Brand Manager"],
  ["citra", "Citra Lestari", "Marketing", "Social Media Specialist"],
  ["dewi", "Dewi Kartika", "Marketing", "Copywriter"],
  ["fajar", "Fajar Nugraha", "Marketing", "Marketing Analyst"],
  ["gita", "Gita Permata", "Marketing", "Event Coordinator"],
  ["eka", "Eka Putri", "Finance", "Accountant"],
  ["joko", "Joko Susilo", "Engineering", "Backend Engineer"],
  ["lukman", "Lukman Hakim", "Engineering", "QA Engineer"],
  ["hendra", "Hendra Gunawan", "Engineering", "Frontend Engineer"],
  ["sari", "Sari Dewanti", "Finance", "Finance Officer"],
];

/** Karyawan contoh yang punya foto di `public/sample/avatars` */
const WITH_PHOTO = new Set(["andi", "bagus", "citra", "eka", "joko", "lukman"]);

export const SAMPLE_EMPLOYEES: CompanyEmployee[] = PEOPLE.map(([id, name, team, role]) => ({
  id,
  name,
  team,
  role,
  ...(WITH_PHOTO.has(id)
    ? { avatarSrc: `/sample/avatars/${name.toLowerCase().replace(" ", "-")}.png` }
    : {}),
}));

/**
 * [karyawan, jenis, mulai, selesai (Desember 2026, 0 = 30 Nov), hari kerja, alasan, pending?].
 * Pengajuan Rina tidak di sini: diambil dari pengajuan karyawan supaya keputusan admin ikut tampil.
 */
type Entry = [string, CompanyAbsenceType, number, number, number, string, boolean?];

const ENTRIES: Entry[] = [
  ["bagus", "annual", 1, 4, 4, "Family trip to Yogyakarta"],
  ["citra", "wfh", 2, 3, 2, "Home internet installation"],
  ["eka", "sick", 3, 3, 1, "Flu, doctor's note attached"],
  ["joko", "annual", 3, 7, 3, "Visiting parents"],
  ["andi", "late", 3, 3, 0.5, "Doctor's appointment"],
  ["lukman", "wfh", 3, 3, 1, "Waiting for a delivery"],
  ["hendra", "late", 4, 4, 0.5, "Doctor's appointment", true],
  ["andi", "wfh", 8, 8, 1, "Car service"],
  ["dewi", "annual", 9, 10, 2, "Personal errands"],
  ["fajar", "wfh", 10, 10, 1, "Plumber visit"],
  ["gita", "annual", 11, 12, 1, "Short trip"],
  ["dewi", "wfh", 14, 14, 1, "Writing sprint"],
  ["citra", "wfh", 15, 15, 1, "Content shoot at home studio"],
  ["andi", "annual", 16, 18, 3, "Family wedding in Bandung"],
  ["dewi", "annual", 16, 17, 2, "Family event"],
  ["fajar", "annual", 16, 17, 2, "Moving house"],
  ["sari", "wfh", 21, 21, 1, "Month-end reconciliation"],
  ["bagus", "wfh", 28, 28, 1, "Year-end planning"],
  ["hendra", "early", 28, 28, 0.5, "School pickup"],
  ["citra", "annual", 29, 30, 2, "New Year trip"],
];

/** Jam untuk izin telat dan pulang cepat */
const TIME: Partial<Record<CompanyAbsenceType, string>> = { late: "10:00", early: "15:00" };

const day = (n: number) => (n === 0 ? new Date(2026, 10, 30) : new Date(2026, 11, n));

export const SAMPLE_ABSENCES: CompanyAbsence[] = ENTRIES.map(
  ([employeeId, type, start, end, workdays, reason, pending], index) => ({
    id: `ca-${index + 1}`,
    employeeId,
    type,
    start: day(start),
    end: day(end),
    workdays,
    reason,
    balanceAfter: 7 - (index % 4),
    ...(TIME[type] ? { time: TIME[type] } : {}),
    ...(pending ? { pending } : {}),
  }),
);
