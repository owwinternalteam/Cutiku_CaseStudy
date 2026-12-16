"use client";

import { ChevronDown, Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { BalancePreviewRow as Row } from "../types";
import { BalancePreviewRow, PREVIEW_GRID } from "./balance-preview-row";

const COLUMNS = [
  "Employee",
  "Join date",
  "Status",
  "2026 allowance",
  "Collective leave",
  "Used",
  "Pending",
  "Available",
];

const CONTROL =
  "rounded-control border-border bg-surface-default text-body text-text-primary focus-within:ring-ring flex h-11 items-center gap-1 border pr-3 pl-4 focus-within:ring-2";

type BalancePreviewTableProps = { rows: Row[]; employeeCount: number };

/** Filter dan tabel contoh saldo per karyawan. */
export function BalancePreviewTable({ rows, employeeCount }: BalancePreviewTableProps) {
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState("all");
  const teams = [...new Set(rows.map((row) => row.team))];
  const visible = rows.filter(
    (row) =>
      row.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (team === "all" || row.team === team),
  );

  return (
    <>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <label className="rounded-control bg-surface-muted text-body focus-within:ring-ring flex h-11 w-full items-center gap-2 px-3 focus-within:ring-2 sm:w-55">
            <Search className="text-icon-secondary size-5" strokeWidth={2.25} aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search employee"
              aria-label="Search employee"
              className="text-text-primary placeholder:text-text-placeholder min-w-0 flex-1 bg-transparent outline-none"
            />
          </label>
          <label className={CONTROL}>
            <span className="sr-only">Team</span>
            <select
              value={team}
              onChange={(event) => setTeam(event.target.value)}
              className="cursor-pointer appearance-none bg-transparent pr-1 outline-none"
            >
              <option value="all">All teams</option>
              {teams.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            <ChevronDown className="text-icon-secondary size-4" aria-hidden />
          </label>
          <span className={CONTROL}>
            Show: sample ({rows.length} of {employeeCount})
          </span>
        </div>
        <p className="text-caption text-text-secondary">
          Pending = held days, already subtracted from Available
        </p>
      </div>

      <section aria-label="Balance preview" className="rounded-board bg-card overflow-x-auto p-3">
        <div role="table" aria-label="Balance preview" className="min-w-220">
          <div role="row" className={cn(PREVIEW_GRID, "bg-surface-muted rounded-md py-3")}>
            {COLUMNS.map((column) => (
              <span key={column} role="columnheader" className="text-caption text-text-secondary">
                {column}
              </span>
            ))}
          </div>
          {visible.length === 0 ? (
            <p className="text-body text-text-secondary px-4 py-8 text-center">
              No employees match this search.
            </p>
          ) : (
            visible.map((row, index) => <BalancePreviewRow key={row.id} row={row} index={index} />)
          )}
        </div>
      </section>
    </>
  );
}
