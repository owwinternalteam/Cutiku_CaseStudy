import {
  getPendingCancellations,
  getPendingSubmissions,
  getRequestHistory,
} from "@/features/leave-request";
import { getHolidayCalendar, getLeavePolicy } from "@/features/policy";
import { getTeamCalendar } from "@/features/team-calendar";
import { SAMPLE_HISTORY } from "./sample-history";
import { RINA, RINA_CONTEXT, SAMPLE_QUEUE } from "./sample-queue";
import { toApprovalRequest, toCancellationApproval } from "./submitted-queue";
import type { ApprovalHistory, ApprovalQueue, ApprovalRequest, TodayOverview } from "./types";

/**
 * Data dashboard admin hari ini (A-01).
 * Sementara pakai DATA CONTOH. Nanti diganti query Supabase, bentuk datanya tetap.
 */
export async function getTodayOverview(): Promise<TodayOverview> {
  const { globalSettings } = await getLeavePolicy();
  return {
    today: new Date(2026, 11, 3),
    teamSize: 42,
    overdueAfterWorkdays: globalSettings.overdueReminderWorkdays,
    counts: { outOfOffice: 6, overdue: 2, queue: 4, cancellation: 0 },
    absentees: [
      {
        id: "1",
        name: "Bagus Santoso",
        department: "Marketing",
        avatarSrc: "/sample/avatars/bagus-santoso.png",
        kind: "annual",
        note: "until 4 Dec 2026",
      },
      {
        id: "2",
        name: "Eka Putri",
        department: "Finance",
        avatarSrc: "/sample/avatars/eka-putri.png",
        kind: "sick",
        note: "Today",
      },
      {
        id: "3",
        name: "Joko Susilo",
        department: "Engineering",
        avatarSrc: "/sample/avatars/joko-susilo.png",
        kind: "annual",
        note: "until 7 Dec 2026",
      },
      {
        id: "4",
        name: "Andi Wijaya",
        department: "Marketing",
        avatarSrc: "/sample/avatars/andi-wijaya.png",
        kind: "late",
        note: "Arrives 10:00",
      },
      {
        id: "5",
        name: "Citra Lestari",
        department: "Marketing",
        avatarSrc: "/sample/avatars/citra-lestari.png",
        kind: "wfh",
        note: "Today",
      },
      {
        id: "6",
        name: "Lukman Hakim",
        department: "Engineering",
        avatarSrc: "/sample/avatars/lukman-hakim.png",
        kind: "wfh",
        note: "Today",
      },
    ],
    nextInQueue: [
      {
        id: "q1",
        name: "Hendra Gunawan",
        avatarSrc: "/sample/avatars/bagus-santoso.png",
        subtitle: "Late arrival · 4 Dec 2026",
        submittedLabel: "1 hour ago",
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
        submittedLabel: "3 days ago",
      },
    ],
    attendanceWeek: [
      { day: "mon", label: "M", percent: 67, tone: "late" },
      { day: "tue", label: "T", percent: 100, tone: "present" },
      { day: "wed", label: "W", percent: 94, tone: "present" },
      { day: "thu", label: "T", percent: 22, tone: "absent" },
    ],
  };
}

// Sementara semua pengajuan dari aplikasi milik karyawan contoh (Rina)
const SUBMITTER = {
  memberId: "rina",
  employee: RINA,
  availableBalance: RINA_CONTEXT.availableBalance,
  history: RINA_CONTEXT.history,
};

/** Pengajuan baru (K-03) dan permintaan pembatalan (K-08) yang dikirim dari aplikasi karyawan */
async function getEmployeeQueue(linkedIds: Set<string>): Promise<ApprovalRequest[]> {
  const [submitted, cancellations] = await Promise.all([
    getPendingSubmissions(),
    getPendingCancellations(),
  ]);
  return Promise.all([
    ...submitted.map(async (r) =>
      toApprovalRequest(r, SUBMITTER, await getTeamCalendar(r.startDate)),
    ),
    ...cancellations
      // Yang sudah ada di data contoh antrian tidak ditampilkan dua kali
      .filter((r) => !linkedIds.has(r.id))
      .map(async (r) => toCancellationApproval(r, SUBMITTER, await getTeamCalendar(r.startDate))),
  ]);
}

/**
 * Antrian approval (A-02 s/d A-05).
 * Sementara pakai DATA CONTOH dari Figma 09 ditambah pengajuan dan permintaan pembatalan
 * dari aplikasi karyawan. Nanti diganti query Supabase, bentuk datanya tetap.
 */
export async function getApprovalQueue(): Promise<ApprovalQueue> {
  const [{ globalSettings }, { holidays }, employeeRequests] = await Promise.all([
    getLeavePolicy(),
    getHolidayCalendar(),
    getRequestHistory(),
  ]);
  // Data contoh yang tersambung ke pengajuan karyawan hilang dari antrian setelah diputuskan
  const statusOf = new Map(employeeRequests.map((r) => [r.id, r.status]));
  const waiting = SAMPLE_QUEUE.filter((request) => {
    const status = request.employeeRequestId && statusOf.get(request.employeeRequestId);
    return !status || status === "pending" || status === "cancellation_pending";
  });
  const linkedIds = new Set(SAMPLE_QUEUE.flatMap((r) => r.employeeRequestId ?? []));
  return {
    now: new Date(2026, 11, 3, 10, 0),
    overdueAfterWorkdays: globalSettings.overdueReminderWorkdays,
    holidays: holidays.map((holiday) => holiday.date),
    teamCapacityPercent: globalSettings.teamCapacityPercent,
    requests: [...(await getEmployeeQueue(linkedIds)), ...waiting],
  };
}

/**
 * Riwayat keputusan approval (Figma 14–14d).
 * Sementara pakai DATA CONTOH. Nanti diganti query Supabase, bentuk datanya tetap.
 */
export async function getApprovalHistory(): Promise<ApprovalHistory> {
  const { globalSettings } = await getLeavePolicy();
  return {
    now: new Date(2026, 11, 3, 10, 0),
    teamCapacityPercent: globalSettings.teamCapacityPercent,
    decisions: SAMPLE_HISTORY,
  };
}
