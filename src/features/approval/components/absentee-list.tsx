"use client";

import { CalendarDays, CalendarHeart, DoorOpen, FileChartColumn } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ListPagination } from "@/components/shared/list-pagination";
import { Panel } from "@/components/shared/panel";
import { PersonRow } from "@/components/shared/person-row";
import { Pill } from "@/components/shared/pill";
import { SegmentedTabs } from "@/components/shared/segmented-tabs";
import { PanelMenu } from "@/components/shared/panel-menu";
import { ABSENCE_KIND_LABEL } from "../constants";
import type { Absentee, AbsenceKind } from "../types";

type Filter = "all" | "leave" | "late" | "wfh";

/** Baris per halaman, supaya tinggi panel sejajar dengan kolom kanan (Next in queue + Attendance) */
const PAGE_SIZE = 4;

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
  const [page, setPage] = useState(1);
  const count = (f: Filter) => absentees.filter((p) => matches(f, p)).length;
  const visible = absentees.filter((p) => matches(filter, p));
  const pageItems = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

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
      <div className="flex flex-1 flex-col gap-3">
        <SegmentedTabs
          label="Filter by type"
          value={filter}
          onChange={(next) => {
            setFilter(next);
            setPage(1);
          }}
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
          <ul className="flex flex-col gap-2">
            {pageItems.map((person) => (
              <PersonRow
                key={person.id}
                name={person.name}
                subtitle={person.department}
                meta={person.note}
                {...(person.avatarSrc ? { avatarSrc: person.avatarSrc } : {})}
                trailing={
                  <Pill tone={person.kind}>{person.label ?? ABSENCE_KIND_LABEL[person.kind]}</Pill>
                }
              />
            ))}
          </ul>
        )}
        <ListPagination
          page={page}
          pageSize={PAGE_SIZE}
          total={visible.length}
          onPageChange={setPage}
          className="mt-auto"
        />
      </div>
    </Panel>
  );
}
