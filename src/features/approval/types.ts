import type { PillTone } from "@/components/shared/pill";

/** Jenis ketidakhadiran yang tampil di dashboard hari ini */
export type AbsenceKind = Extract<PillTone, "annual" | "sick" | "late" | "wfh">;

export type Absentee = {
  id: string;
  name: string;
  department: string;
  avatarSrc?: string;
  kind: AbsenceKind;
  /** Keterangan waktu, misalnya "sampai 4 Des 2026" atau "Datang 10.00" */
  note: string;
};

export type QueueItem = {
  id: string;
  name: string;
  avatarSrc?: string;
  subtitle: string;
  /** Diisi kalau menunggu terlalu lama, misalnya 4 */
  overdueDays?: number;
  /** "1 jam lalu" */
  submittedLabel?: string;
};

export type AttendanceDay = {
  day: string;
  label: string;
  /** 0–100 */
  percent: number;
  tone: "present" | "late" | "absent";
};

export type TodayOverview = {
  today: Date;
  teamSize: number;
  overdueAfterDays: number;
  counts: { outOfOffice: number; overdue: number; queue: number; cancellation: number };
  absentees: Absentee[];
  nextInQueue: QueueItem[];
  attendanceWeek: AttendanceDay[];
};
