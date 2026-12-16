"use client";

import { useState } from "react";
import { formatDayMonth } from "@/lib/format";
import { toast } from "@/lib/toast";
import { balancesUpdatedLabel, deductsBalance } from "../holidays";
import type { HolidayFormValues } from "../schema";
import type { Holiday } from "../types";

/**
 * Daftar tanggal libur di halaman A-09 beserta aksinya: tambah, ubah potong saldo, hapus.
 * Setiap aksi menampilkan toast. Perubahan saldo cuti bersama ikut disebut (Figma 12d).
 */
export function useHolidayList(initial: Holiday[], employeeCount: number) {
  const [holidays, setHolidays] = useState(initial);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const balances = (days: number) => ` ${balancesUpdatedLabel(employeeCount, days)}`;

  function add(values: HolidayFormValues): Holiday {
    const holiday: Holiday = { id: crypto.randomUUID(), ...values };
    setHolidays((current) => [...current, holiday]);
    setHighlightedId(holiday.id);
    toast.success(`${holiday.name} added.${deductsBalance(holiday) ? balances(-1) : ""}`);
    return holiday;
  }

  function setDeduction(target: Holiday, deductsAnnual: boolean) {
    setHolidays((current) =>
      current.map((holiday) =>
        holiday.id === target.id ? { ...holiday, deductsAnnual } : holiday,
      ),
    );
    setHighlightedId(null);
    const day = formatDayMonth(target.date);
    toast.success(
      deductsAnnual
        ? `${day} now deducts annual leave.${balances(-1)}`
        : `${day} no longer deducts annual leave.${balances(1)}`,
    );
  }

  function remove(target: Holiday) {
    setHolidays((current) => current.filter((holiday) => holiday.id !== target.id));
    setHighlightedId(null);
    const day = formatDayMonth(target.date);
    toast.success(`${day} deleted.${deductsBalance(target) ? balances(1) : ""}`);
  }

  return { holidays, highlightedId, add, setDeduction, remove };
}
