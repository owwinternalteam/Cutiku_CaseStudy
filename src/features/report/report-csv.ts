import { TYPE_LABEL, type EmployeeReportRow, type TypeReportRow } from "./report";

/** CSV tabel per karyawan, untuk payroll */
export function employeeReportCsv(rows: EmployeeReportRow[]): [string[], (string | number)[][]] {
  return [
    [
      "Employee",
      "Team",
      "Annual",
      "Sick",
      "Special",
      "Unpaid",
      "Late / early",
      "WFH",
      "Balance left",
    ],
    rows.map((row) => [
      row.employee.name,
      row.employee.team,
      row.annual,
      row.sick,
      row.special,
      row.unpaid,
      row.late,
      row.wfh,
      row.employee.balanceLeft,
    ]),
  ];
}

/** CSV tabel per jenis */
export function typeReportCsv(rows: TypeReportRow[]): [string[], (string | number)[][]] {
  return [
    ["Leave type", "Requests", "Days", "Employees", "Share of days"],
    rows.map((row) => [TYPE_LABEL[row.type], row.requests, row.days, row.employees, row.share]),
  ];
}
