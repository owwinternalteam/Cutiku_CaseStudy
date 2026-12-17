import { getBalanceSummary } from "@/features/balance";
import { getHolidayCalendar, getLeavePolicy } from "@/features/policy";
import { getTeamCalendar } from "@/features/team-calendar";
import type { RequestFormData } from "./request-form-state";

// Sementara: karyawan contoh (Rina). Diganti user login begitu Supabase jalan
const CURRENT_MEMBER_ID = "rina";

/**
 * Data form pengajuan (K-03): saldo, kuota WFH, libur, jadwal tim, dan kebijakan.
 * Dirakit dari fitur lain lewat index-nya; nanti satu query Supabase, bentuk datanya tetap.
 */
export async function getRequestFormData(today: Date): Promise<RequestFormData> {
  const [balance, holidays, policy, team] = await Promise.all([
    getBalanceSummary(),
    getHolidayCalendar(),
    getLeavePolicy(),
    getTeamCalendar(today),
  ]);
  const types = policy.leaveTypes;
  return {
    context: {
      annualAvailable: balance.annual.available,
      wfh: {
        usedThisMonth: balance.wfh.usedThisMonth,
        monthlyQuota: balance.wfh.monthlyQuota,
        monthLabel: today.toLocaleString("en-GB", { month: "long" }),
      },
      holidays: holidays.holidays.map((holiday) => holiday.date),
      lateDeductionDays: types.find((type) => type.id === "late")?.deductionDays ?? 0.5,
      teamCapacityPercent: policy.globalSettings.teamCapacityPercent,
    },
    teamAbsences: team.absences
      .filter((absence) => absence.memberId !== CURRENT_MEMBER_ID)
      .map(({ memberId, start, end }) => ({ memberId, start, end })),
    teamSize: team.members.length,
    employeeName: team.members.find((member) => member.id === CURRENT_MEMBER_ID)?.name ?? "",
    specialEvents: types.find((type) => type.id === "special_leave")?.events ?? [],
    today,
  };
}
