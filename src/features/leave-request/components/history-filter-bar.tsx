"use client";

import { usePathname, useRouter } from "next/navigation";
import { FilterBar, type FilterDefinition } from "@/components/shared/filter-bar";

type HistoryFilterBarProps = {
  filters: FilterDefinition[];
  value: Record<string, string>;
};

/** FilterBar riwayat: pilihan disimpan di URL (?status=&type=&year=) supaya bisa dibagikan/di-refresh. */
export function HistoryFilterBar({ filters, value }: HistoryFilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();

  const update = (next: Record<string, string>) => {
    const params = new URLSearchParams();
    for (const filter of filters) {
      const selected = next[filter.key];
      // Nilai bawaan (opsi pertama) tidak ditulis ke URL; halaman kembali ke 1
      if (selected && selected !== filter.options[0]?.value) params.set(filter.key, selected);
    }
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return <FilterBar filters={filters} value={value} onChange={update} label="Filter requests" />;
}
