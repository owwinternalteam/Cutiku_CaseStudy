import type { LeaveRecord, ReportLeaveType } from "./types";

/** [karyawan, jenis, "YYYY-MM-DD", hari, jumlah pengajuan] */
type Entry = [string, ReportLeaveType, string, number, number];

/** Pengajuan disetujui (DATA CONTOH). Total 2026 per karyawan sama dengan Figma 14 */
const ENTRIES: Entry[] = [
  ["ra", "annual", "2026-04-13", 1, 1],
  ["ra", "late", "2026-06-02", 1, 2],
  ["ra", "sick", "2026-12-07", 1, 1],
  ["ra", "wfh", "2026-03-01", 10, 10],
  ["ra", "wfh", "2026-12-01", 8, 8],
  ["aw", "annual", "2026-08-17", 4.5, 2],
  ["aw", "late", "2026-09-09", 0.5, 1],
  ["aw", "special", "2026-05-20", 2, 1],
  ["aw", "wfh", "2026-02-01", 20, 20],
  ["aw", "wfh", "2026-11-01", 11, 11],
  ["hg", "annual", "2026-07-06", 5.5, 3],
  ["hg", "late", "2026-11-18", 1.5, 3],
  ["hg", "sick", "2026-10-12", 2, 1],
  ["hg", "wfh", "2026-05-01", 25, 25],
  ["hg", "wfh", "2026-12-01", 15, 15],
  ["sd", "annual", "2026-03-24", 3, 1],
  ["sd", "unpaid", "2026-09-28", 1, 1],
  ["sd", "wfh", "2026-06-01", 12, 12],
  ["pa", "wfh", "2026-09-01", 9, 9],
  ["aw", "annual", "2025-07-14", 6, 2],
  ["hg", "annual", "2025-12-22", 8, 2],
  ["sd", "annual", "2025-10-06", 4, 1],
  ["sd", "wfh", "2025-08-01", 10, 10],
];

export const SAMPLE_RECORDS: LeaveRecord[] = ENTRIES.map(
  ([employeeId, type, iso, days, requests], index) => {
    const [year = 0, month = 1, day = 1] = iso.split("-").map(Number);
    return {
      id: `r${index}`,
      employeeId,
      type,
      date: new Date(year, month - 1, day),
      days,
      requests,
    };
  },
);
