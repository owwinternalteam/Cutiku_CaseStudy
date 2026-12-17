import { getNavSections, type AppRole } from "./nav-items";

/** Satu hasil di pencarian global (⌘K) */
export type SearchItem = {
  id: string;
  label: string;
  /** Teks kecil di kanan, misalnya tim atau "Pending" */
  meta?: string;
  /** Kata tambahan yang ikut dicari tapi tidak tampil, misalnya email */
  keywords?: string;
  href: string;
};

export type SearchGroup = { label: string; items: SearchItem[] };

/** Halaman di menu samping yang sudah jadi (tanpa yang bertanda "Soon") */
export function pageSearchGroup(role: AppRole): SearchGroup {
  const items = getNavSections(role).flatMap((section) =>
    section.items.flatMap((item) => {
      if (item.soon) return [];
      if (item.children) return item.children;
      return item.href ? [{ label: item.label, href: item.href }] : [];
    }),
  );
  return {
    label: "Pages",
    items: items.map((link) => ({
      id: `page-${link.href}`,
      label: link.label,
      meta: "Page",
      href: link.href,
    })),
  };
}

/**
 * Hasil yang cocok dengan semua kata di `query` (huruf besar/kecil diabaikan), paling banyak
 * `limit` per grup. Grup tanpa hasil dibuang.
 */
export function filterSearchGroups(
  groups: SearchGroup[],
  query: string,
  limit: number,
): SearchGroup[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  return groups
    .map((group) => ({
      label: group.label,
      items: group.items
        .filter((item) => {
          const text = `${item.label} ${item.meta ?? ""} ${item.keywords ?? ""}`.toLowerCase();
          return terms.every((term) => text.includes(term));
        })
        .slice(0, limit),
    }))
    .filter((group) => group.items.length > 0);
}
