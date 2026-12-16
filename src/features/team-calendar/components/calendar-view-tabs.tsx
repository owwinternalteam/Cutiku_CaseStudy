"use client";

import { LayoutGrid, List } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SegmentedTabs } from "@/components/shared/segmented-tabs";
import type { CalendarView } from "../team-calendar-view";

const TABS = [
  { value: "grid" as const, label: "Grid", icon: LayoutGrid },
  { value: "list" as const, label: "List", icon: List },
];

/** Pindah tampilan Grid/List lewat URL, bulan yang dipilih tetap. */
export function CalendarViewTabs({ value }: { value: CalendarView }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function change(view: CalendarView) {
    const params = new URLSearchParams(searchParams);
    if (view === "grid") params.delete("view");
    else params.set("view", view);
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return <SegmentedTabs tabs={TABS} value={value} onChange={change} label="Calendar view" />;
}
