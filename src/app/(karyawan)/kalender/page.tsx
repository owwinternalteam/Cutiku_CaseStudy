import { io } from "next/cache";
import { PageHeader } from "@/components/shared/page-header";
import { getTeamCalendar, parseCalendarParams, TeamCalendarBoard } from "@/features/team-calendar";
import { EmployeeShell } from "@/app/(karyawan)/employee-shell";

/** Kalender tim (K-09): siapa yang cuti, telat, atau WFH di tim sendiri. Bulan dan tampilan dibaca dari URL. */
export default async function TeamCalendarPage({ searchParams }: PageProps<"/kalender">) {
  await io();
  const today = new Date();
  const { month, view } = parseCalendarParams(await searchParams, today);
  const calendar = await getTeamCalendar(month);
  return (
    <EmployeeShell breadcrumbs={[{ label: "Team calendar" }]}>
      <PageHeader
        title="Team calendar"
        description={`${calendar.teamName} team · ${calendar.members.length} people`}
      />
      <TeamCalendarBoard calendar={calendar} month={month} view={view} today={today} />
    </EmployeeShell>
  );
}
