import type { SearchGroup } from "@/components/shared/app-shell";
import type { EmployeeDirectory } from "./types";

/** Karyawan di pencarian global (⌘K): dicari lewat nama, tim, atau email, membuka drawer detail */
export function employeeSearchGroup({
  employees,
}: Pick<EmployeeDirectory, "employees">): SearchGroup {
  return {
    label: "Employees",
    items: employees.map((employee) => ({
      id: `employee-${employee.id}`,
      label: employee.name,
      meta: employee.team,
      keywords: employee.email,
      href: `/admin/karyawan?employee=${employee.id}`,
    })),
  };
}
