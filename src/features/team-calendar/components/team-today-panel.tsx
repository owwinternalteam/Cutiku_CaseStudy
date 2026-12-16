import { Users } from "lucide-react";
import { Panel } from "@/components/shared/panel";
import { PanelLink } from "@/components/shared/panel-link";
import { PersonRow } from "@/components/shared/person-row";
import { Pill, type PillTone } from "@/components/shared/pill";
import type { TeamAbsenceKind, TeamToday } from "../types";

const KIND: Record<TeamAbsenceKind, { label: string; tone: PillTone }> = {
  leave: { label: "Leave", tone: "annual" },
  late: { label: "Late arrival", tone: "late" },
  wfh: { label: "WFH", tone: "wfh" },
};

/** Panel "<Tim> team today" di beranda karyawan (K-01): siapa yang tidak di kantor hari ini. */
export function TeamTodayPanel({ team }: { team: TeamToday }) {
  return (
    <Panel
      title={`${team.teamName} team today`}
      icon={Users}
      actions={<PanelLink label="Calendar" href="/kalender" />}
    >
      {team.members.length === 0 ? (
        <p className="text-body text-text-secondary px-3 py-6 text-center">
          Everyone is in the office today.
        </p>
      ) : (
        <ul className="flex flex-col">
          {team.members.map((member) => (
            <PersonRow
              key={member.id}
              name={member.name}
              {...(member.avatarSrc ? { avatarSrc: member.avatarSrc } : {})}
              {...(member.note ? { meta: member.note } : {})}
              trailing={<Pill tone={KIND[member.kind].tone}>{KIND[member.kind].label}</Pill>}
            />
          ))}
        </ul>
      )}
    </Panel>
  );
}
