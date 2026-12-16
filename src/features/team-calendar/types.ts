/** Kalender tim hanya menampilkan jenis umum: sakit tampil sebagai "Leave" (tanpa alasan). */
export type TeamAbsenceKind = "leave" | "late" | "wfh";

type TeamMemberToday = {
  id: string;
  name: string;
  avatarSrc?: string;
  kind: TeamAbsenceKind;
  /** Keterangan kecil, misalnya "Arrives 10:00" */
  note?: string;
};

export type TeamToday = {
  teamName: string;
  members: TeamMemberToday[];
};

export type UpcomingHoliday = {
  id: string;
  name: string;
  date: Date;
};
