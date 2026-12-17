"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { downloadCsv, toCsv } from "@/lib/csv";
import { toast } from "@/lib/toast";
import { useAdoptParam } from "@/lib/use-adopt-param";
import {
  employeesCsv,
  employeeStatus,
  filterEmployees,
  leaveLeftNote,
  type EmployeeFilter,
} from "../employees";
import type { Employee, EmployeeDirectory, EmployeeStatus } from "../types";
import { AddEmployeeDialog } from "./add-employee-dialog";
import { EmployeeDrawer } from "./employee-drawer";
import { EmployeeFilters } from "./employee-filters";
import { EMPLOYEE_GRID, EmployeeRow } from "./employee-row";
import { useEmployeeDirectory } from "./use-employee-directory";

const COLUMNS = ["Name", "Team", "Join date", "Leave left", "WFH allowance", "Status"];
const ALL: EmployeeFilter = { query: "", team: "all", status: "all" };

type EmployeesPageProps = {
  data: EmployeeDirectory;
  today: Date;
  /** Dari `?employee=` (pencarian global): drawer karyawan ini langsung terbuka */
  openEmployeeId: string | null;
};

/**
 * Isi halaman karyawan (A-10 s/d A-13, frame Figma 13–13k): daftar, filter, tambah karyawan,
 * dan drawer detail (profil, saldo & WFH, riwayat aktivitas).
 */
export function EmployeesPage({ data, today, openEmployeeId }: EmployeesPageProps) {
  const directory = useEmployeeDirectory(data);
  const [filter, setFilter] = useState<EmployeeFilter>(ALL);
  const [addOpen, setAddOpen] = useState(false);
  const [openId, setOpenId] = useState(openEmployeeId);
  useAdoptParam(openEmployeeId, setOpenId);
  const router = useRouter();
  const pathname = usePathname();

  const statusOf = (employee: Employee) => employeeStatus(employee, today, data.rules);
  const { employees } = directory;
  const visible = filterEmployees(employees, filter, statusOf);
  const countStatus = (status: EmployeeStatus) =>
    employees.filter((employee) => statusOf(employee) === status).length;
  const inactive = countStatus("inactive");
  const opened = employees.find((employee) => employee.id === openId) ?? null;

  return (
    <>
      <PageHeader
        title="Employees"
        description={`${employees.length - inactive} active · ${inactive} inactive. A login account is created as soon as you add an employee.`}
        actions={
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                const [headers, rows] = employeesCsv(visible, statusOf);
                downloadCsv("employees.csv", toCsv(headers, rows));
                toast.success("CSV file is downloading.");
              }}
            >
              Export CSV
            </Button>
            <Button onClick={() => setAddOpen(true)}>+ Add employee</Button>
          </div>
        }
      />
      <EmployeeFilters
        value={filter}
        onChange={setFilter}
        shown={visible.length}
        teams={data.teams.map((name) => ({
          name,
          count: employees.filter((employee) => employee.team === name).length,
        }))}
        statusCounts={{
          all: employees.length,
          active: countStatus("active"),
          waiting: countStatus("waiting"),
          inactive,
        }}
      />
      <DataTable
        label="Employees"
        grid={EMPLOYEE_GRID}
        columns={COLUMNS}
        tableClassName="min-w-220"
        {...(visible.length === 0 ? { emptyMessage: "No employees match these filters." } : {})}
      >
        {visible.map((employee) => {
          const status = statusOf(employee);
          return (
            <EmployeeRow
              key={employee.id}
              employee={employee}
              status={status}
              leaveNote={leaveLeftNote(employee, status, data.rules)}
              highlighted={employee.id === directory.highlightedId}
              onOpen={() => setOpenId(employee.id)}
            />
          );
        })}
      </DataTable>

      <AddEmployeeDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        teams={data.teams}
        rules={data.rules}
        employees={employees}
        onAdd={directory.add}
      />
      <EmployeeDrawer
        employee={opened}
        employees={employees}
        teams={data.teams}
        activity={directory.activity}
        actions={directory}
        onClose={() => {
          setOpenId(null);
          // Hapus ?employee= supaya karyawan yang sama bisa dibuka lagi dari pencarian global
          if (openEmployeeId) router.replace(pathname, { scroll: false });
        }}
      />
    </>
  );
}
