import {
  getPendingCancellations,
  getPendingSubmissions,
  getRequestHistory,
  type LeaveRequestSummary,
} from "@/features/leave-request";
import { getCompanyCalendar } from "@/features/company-calendar";
import { getHolidayCalendar, getLeavePolicy } from "@/features/policy";
import { getTeamCalendar } from "@/features/team-calendar";
import { recentHistory } from "./recent-history";
import { SAMPLE_HISTORY } from "./sample-history";
import { RINA, RINA_CONTEXT, SAMPLE_QUEUE } from "./sample-queue";
import { toApprovalRequest, toCancellationApproval } from "./submitted-queue";
import { absenteesOn } from "./out-today";
import { summarizeQueue } from "./today-queue";
import type { ApprovalHistory, ApprovalQueue, ApprovalRequest, TodayOverview } from "./types";

/**
 * Data dashboard admin hari ini (A-01). Angka antrian dan "Next in queue" dihitung dari antrian
 * approval, yang off hari ini dari kalender perusahaan (A-06). Kehadiran minggu ini masih DATA CONTOH.
 * Nanti query Supabase, bentuk datanya tetap.
 */
export async function getTodayOverview(): Promise<TodayOverview> {
  const today = new Date(2026, 11, 3);
  const [queue, calendar] = await Promise.all([getApprovalQueue(), getCompanyCalendar()]);
  const { counts, nextInQueue } = summarizeQueue(queue);
  const absentees = absenteesOn(calendar, today);
  return {
    today,
    teamSize: 42,
    overdueAfterWorkdays: queue.overdueAfterWorkdays,
    counts: { ...counts, outOfOffice: absentees.length },
    absentees,
    nextInQueue,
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
};

/** Pengajuan baru (K-03) dan permintaan pembatalan (K-08) yang dikirim dari aplikasi karyawan */
async function getEmployeeQueue(
  linkedIds: Set<string>,
  employeeRequests: LeaveRequestSummary[],
): Promise<ApprovalRequest[]> {
  const [submitted, cancellations] = await Promise.all([
    getPendingSubmissions(),
    getPendingCancellations(),
  ]);
  // Riwayat singkat per kartu: pengajuan lain yang menunggu dan keputusan tahun ini (A-03)
  const submitterFor = (r: LeaveRequestSummary) => ({
    ...SUBMITTER,
    history: recentHistory(employeeRequests, r.id, r.startDate.getFullYear()),
  });
  return Promise.all([
    ...submitted.map(async (r) =>
      toApprovalRequest(r, submitterFor(r), await getTeamCalendar(r.startDate)),
    ),
    ...cancellations
      // Yang sudah ada di data contoh antrian tidak ditampilkan dua kali
      .filter((r) => !linkedIds.has(r.id))
      .map(async (r) =>
        toCancellationApproval(r, submitterFor(r), await getTeamCalendar(r.startDate)),
      ),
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
    requests: [...(await getEmployeeQueue(linkedIds, employeeRequests)), ...waiting],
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
