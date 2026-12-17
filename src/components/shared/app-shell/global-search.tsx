"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import type { AppRole } from "./nav-items";
import { pageSearchGroup, type SearchGroup, type SearchItem } from "./search-items";
import { SearchPalette } from "./search-palette";

type GlobalSearchProps = {
  role: AppRole;
  /** Grup hasil dari fitur (karyawan, pengajuan). Grup "Pages" selalu ditambahkan di akhir */
  groups: SearchGroup[];
};

/**
 * Pencarian global di baris atas: tombol "Search… ⌘K" yang membuka jendela cari ke seluruh aplikasi.
 * Beda dengan kolom cari di halaman (misalnya "Search name or email") yang hanya menyaring tabel itu.
 */
export function GlobalSearch({ role, groups }: GlobalSearchProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function openItem(item: SearchItem) {
    setOpen(false);
    router.push(item.href);
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-keyshortcuts="Meta+K Control+K"
        className="rounded-control bg-surface-default text-body text-text-placeholder focus-visible:ring-ring flex h-10 w-full max-w-70 items-center gap-2 px-3 focus-visible:ring-2 focus-visible:outline-none"
      >
        <Search className="text-icon-secondary size-5" strokeWidth={2.25} aria-hidden />
        <span className="flex-1 truncate text-left">Search…</span>
        <kbd className="text-caption hidden sm:inline">⌘K</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="bg-surface-overlay data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50" />
        <Dialog.Content
          aria-describedby={undefined}
          className="bg-popover text-popover-foreground shadow-dialog data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-24 left-1/2 z-50 flex w-[calc(100%-2.5rem)] max-w-160 -translate-x-1/2 flex-col overflow-hidden rounded-md"
        >
          <Dialog.Title className="sr-only">Search</Dialog.Title>
          <SearchPalette groups={[...groups, pageSearchGroup(role)]} onOpen={openItem} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
