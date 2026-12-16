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

/** Jenis yang tampil di kalender tim; "early" = pulang cepat (tampil oranye seperti telat). */
export type TeamAbsenceType = "leave" | "wfh" | "late" | "early";

export type TeamMember = {
  id: string;
  name: string;
  /** Baris kecil di bawah nama: "You" untuk yang login, selain itu nama tim */
  subtitle: string;
};

export type TeamAbsence = {
  id: string;
  memberId: string;
  type: TeamAbsenceType;
  start: Date;
  end: Date;
  /** Belum disetujui admin */
  pending?: boolean;
};

export type TeamCalendarHoliday = { date: Date; name: string; note?: string };

export type TeamCalendar = {
  teamName: string;
  members: TeamMember[];
  absences: TeamAbsence[];
  holidays: TeamCalendarHoliday[];
};
