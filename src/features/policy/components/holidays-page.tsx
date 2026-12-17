"use client";

import { CalendarDays, Info } from "lucide-react";
import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { SearchField } from "@/components/shared/search-field";
import { SegmentedTabs } from "@/components/shared/segmented-tabs";
import { Button } from "@/components/ui/button";
import {
  countHolidays,
  filterHolidaysByName,
  hasHolidayOn,
  holidaysInYear,
  HOLIDAY_KIND_LABEL,
  type HolidayFilter,
} from "../holidays";
import type { HolidayCalendar } from "../types";
import { AddHolidayDialog } from "./add-holiday-dialog";
import { HolidayTable } from "./holiday-table";
import { useHolidayList } from "./use-holiday-list";
import { YearSwitcher } from "./year-switcher";

/**
 * Isi halaman hari libur & cuti bersama (A-09, frame Figma 12–12g):
 * tambah tanggal, ubah potong saldo cuti bersama, hapus tanggal, pindah tahun, filter jenis, dan cari nama.
 * Sementara semua perubahan disimpan di state lokal. Simpan ke database lewat server action nanti.
 */
export function HolidaysPage({ data }: { data: HolidayCalendar }) {
  const [year, setYear] = useState(data.year);
  const [filter, setFilter] = useState<HolidayFilter>("all");
  const [query, setQuery] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const list = useHolidayList(data.holidays, data.employeeCount);

  const inYear = holidaysInYear(list.holidays, year);
  const counts = countHolidays(inYear);
  const ofKind = filter === "all" ? inYear : inYear.filter((holiday) => holiday.kind === filter);
  const visible = filterHolidaysByName(ofKind, query);
  const kindLabel = filter === "all" ? "dates" : HOLIDAY_KIND_LABEL[filter].toLowerCase();
  const source = data.sources[year];
  const openAdd = () => setAddOpen(true);

  return (
    <>
      <PageHeader
        title={`Holidays & collective leave ${year}`}
        description="Not counted as workdays. Collective leave can deduct annual leave per date."
        actions={<Button onClick={openAdd}>+ Add date</Button>}
      />
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          {/* Selalu tampil di paling kiri, supaya posisinya tidak bergeser saat tahun kosong */}
          <SearchField value={query} onChange={setQuery} placeholder="Search holiday name" />
          <YearSwitcher
            year={year}
            onChange={(next) => {
              setYear(next);
              setFilter("all");
            }}
          />
          {inYear.length > 0 ? (
            <SegmentedTabs
              label="Filter dates"
              value={filter}
              onChange={setFilter}
              tabs={[
                { value: "all", label: `All (${counts.all})` },
                {
                  value: "public_holiday",
                  label: `Public holidays (${counts.public_holiday})`,
                },
                {
                  value: "collective_leave",
                  label: `Collective leave (${counts.collective_leave})`,
                },
              ]}
            />
          ) : null}
        </div>
        {source ? <p className="text-caption text-text-secondary">Source: {source}</p> : null}
      </div>

      {inYear.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title={`No holidays for ${year} yet. Add the first date.`}
          description={`Until dates are added, workday counts for ${year} only exclude weekends.`}
          action={{ label: "+ Add date", onClick: openAdd }}
        />
      ) : (
        <>
          <p
            role="note"
            className="bg-surface-info-subtle text-caption text-text-primary flex items-center gap-3 rounded-md px-4 py-3.5"
          >
            <Info className="text-info-foreground size-4.5 shrink-0" aria-hidden />
            Collective leave that deducts annual leave immediately reduces the balance of all
            employees. Change it before the date, not after.
          </p>
          <HolidayTable
            holidays={visible}
            employeeCount={data.employeeCount}
            highlightedId={list.highlightedId}
            emptyMessage={
              query.trim()
                ? `No ${kindLabel} match “${query.trim()}” in ${year}.`
                : `No ${kindLabel} in ${year}.`
            }
            onDeductionChange={list.setDeduction}
            onDelete={list.remove}
          />
        </>
      )}

      <AddHolidayDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        employeeCount={data.employeeCount}
        isTaken={(date) => hasHolidayOn(list.holidays, date)}
        onAdd={(values) => {
          const added = list.add(values);
          setYear(added.date.getFullYear());
          if (filter !== "all" && filter !== added.kind) setFilter("all");
        }}
      />
    </>
  );
}
