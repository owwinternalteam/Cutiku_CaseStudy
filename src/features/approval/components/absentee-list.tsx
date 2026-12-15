"use client";

import { CalendarDays, CalendarHeart, DoorOpen, FileChartColumn } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Panel } from "@/components/shared/panel";
import { PersonRow } from "@/components/shared/person-row";
import { Pill } from "@/components/shared/pill";
import { SegmentedTabs } from "@/components/shared/segmented-tabs";
import { PanelMenu } from "@/components/shared/panel-menu";
import { ABSENCE_KIND_LABEL } from "../constants";
import type { Absentee, AbsenceKind } from "../types";

type Filter = "all" | "leave" | "late" | "wfh";

const FILTER_KINDS: Record<Exclude<Filter, "all">, AbsenceKind[]> = {
  leave: ["annual", "sick"],
  late: ["late"],
  wfh: ["wfh"],
};

function matches(filter: Filter, person: Absentee) {
  return filter === "all" || FILTER_KINDS[filter].includes(person.kind);
}

/** Panel "Yang tidak di kantor hari ini" dengan filter jenis. */
export function AbsenteeList({ absentees }: { absentees: Absentee[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const count = (f: Filter) => absentees.filter((p) => matches(f, p)).length;
  const visible = absentees.filter((p) => matches(filter, p));

  return (
    <Panel
      title="Who's out of office today"
      icon={DoorOpen}
      className="lg:flex-[1.4]"
      actions={
        <>
          <Link
            href="/admin/kalender"
            className="bg-surface-control text-body-lg text-text-primary hidden h-12 items-center gap-2 rounded-md pr-4 pl-3 sm:flex"
          >
            <CalendarDays className="size-5" strokeWidth={2.25} aria-hidden />
            Calendar
          </Link>
          <PanelMenu
            items={[
              { label: "Open calendar", href: "/admin/kalender", icon: <CalendarDays /> },
              { label: "View holidays", href: "/admin/hari-libur", icon: <CalendarHeart /> },
              { label: "View reports", href: "/admin/rekap", icon: <FileChartColumn /> },
            ]}
          />
        </>
      }
    >
      <div className="flex flex-col gap-3">
        <SegmentedTabs
          label="Filter by type"
          value={filter}
          onChange={setFilter}
          tabs={[
            { value: "all", label: `All · ${count("all")}` },
            { value: "leave", label: `Leave · ${count("leave")}` },
            { value: "late", label: `Late arrival · ${count("late")}` },
            { value: "wfh", label: `WFH · ${count("wfh")}` },
          ]}
        />
        {visible.length === 0 ? (
          <p className="text-body text-text-secondary px-3 py-8 text-center">
            Everyone is in the office today.
          </p>
        ) : (
          <ul className="flex flex-col">
            {visible.map((person) => (
              <PersonRow
                key={person.id}
                name={person.name}
                subtitle={person.department}
                meta={person.note}
                {...(person.avatarSrc ? { avatarSrc: person.avatarSrc } : {})}
                trailing={<Pill tone={person.kind}>{ABSENCE_KIND_LABEL[person.kind]}</Pill>}
              />
            ))}
          </ul>
        )}
      </div>
    </Panel>
  );
}
