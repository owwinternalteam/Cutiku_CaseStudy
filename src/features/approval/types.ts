import type { PillTone } from "@/components/shared/pill";
import type { RequestType as LeaveRequestType } from "@/features/leave-request";

/** Jenis ketidakhadiran yang tampil di dashboard hari ini */
export type AbsenceKind = Extract<PillTone, "annual" | "sick" | "late" | "wfh">;

export type Absentee = {
  id: string;
  name: string;
  department: string;
  avatarSrc?: string;
  kind: AbsenceKind;
  /** Label pill kalau beda dari jenisnya, misalnya "Special leave" atau "Early leave" */
  label?: string;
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
  /** Batas "menunggu terlalu lama" dari kebijakan (A-05), dalam hari kerja */
  overdueAfterWorkdays: number;
  counts: { outOfOffice: number; overdue: number; queue: number; cancellation: number };
  absentees: Absentee[];
  nextInQueue: QueueItem[];
  attendanceWeek: AttendanceDay[];
};

/** Jenis pengajuan di antrian approval (A-02): semua jenis dari form karyawan */
export type RequestType = LeaveRequestType;

type ApprovalHistoryEntry = {
  label: string;
  /** pending = pengajuan lain yang masih menunggu keputusan */
  status: "pending" | "approved" | "completed" | "rejected";
};

/** Satu pengajuan (atau permintaan batal) yang menunggu keputusan admin */
export type ApprovalRequest = {
  id: string;
  /** request = pengajuan baru, cancellation = minta batal cuti yang sudah disetujui */
  kind: "request" | "cancellation";
  type: RequestType;
  employee: {
    name: string;
    team: string;
    joinDate: Date;
    teamSize: number;
    avatarSrc?: string;
  };
  start: Date;
  end: Date;
  /** Hari kerja yang dipotong, 0.5 untuk telat/pulang cepat */
  days: number;
  submittedAt: Date;
  reason: string;
  /** Saldo tahunan tersedia sekarang (hari yang ditahan sudah dikurangi) */
  availableBalance: number;
  /** Rekan satu tim yang off di tanggal yang sama, misalnya "Andi (16–18 Dec)" */
  teammatesOff: string[];
  history: ApprovalHistoryEntry[];
  /** Keterangan jenis dari form: "Own marriage (3 days)", "Arrives 10:00" */
  typeDetail?: string;
  /** Nama file lampiran dari form (upload ke Storage menyusul) */
  attachmentName?: string;
  /** id pengajuan di sisi karyawan. Diisi kalau keputusan harus mengubah status karyawan */
  employeeRequestId?: string;
};

export type ApprovalQueue = {
  /** "Sekarang" untuk menghitung lama menunggu */
  now: Date;
  /** Batas "menunggu terlalu lama" dari kebijakan (A-05), dalam hari kerja */
  overdueAfterWorkdays: number;
  /** Hari libur nasional dan cuti bersama, tidak dihitung sebagai hari menunggu */
  holidays: Date[];
  /** Batas peringatan kapasitas tim dari kebijakan (A-07), dalam persen */
  teamCapacityPercent: number;
  requests: ApprovalRequest[];
};

export type DecisionOutcome =
  "approved" | "rejected" | "cancellation_approved" | "cancellation_rejected";

/** Pengajuan yang sudah diputuskan, untuk riwayat approval (Figma 14) */
export type DecidedRequest = ApprovalRequest & {
  decision: {
    outcome: DecisionOutcome;
    by: string;
    at: Date;
    /** Catatan atau alasan yang dikirim ke karyawan */
    note?: string;
    /** Khusus pembatalan: kapan cuti aslinya disetujui */
    originallyApprovedAt?: Date;
  };
};

export type ApprovalHistory = {
  now: Date;
  teamCapacityPercent: number;
  decisions: DecidedRequest[];
};
