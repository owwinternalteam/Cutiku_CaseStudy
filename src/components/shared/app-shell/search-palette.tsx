"use client";

import { Search } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { filterSearchGroups, type SearchGroup, type SearchItem } from "./search-items";

/** Hasil paling banyak per grup */
const LIMIT = 5;
const LIST_ID = "global-search-results";
const optionId = (index: number) => `global-search-option-${index}`;

type SearchPaletteProps = {
  groups: SearchGroup[];
  onOpen: (item: SearchItem) => void;
};

/**
 * Isi jendela pencarian global (Figma "Search palette"): kolom cari, hasil per grup, petunjuk tombol.
 * Panah atas/bawah memindah pilihan, Enter membuka. Baris terpilih: garisnya dan garis di atasnya hilang.
 */
export function SearchPalette({ groups, onOpen }: SearchPaletteProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const results = filterSearchGroups(groups, query, LIMIT);
  const items = results.flatMap((group) => group.items);
  const activeIndex = Math.min(active, items.length - 1);
  const activeItem = items[activeIndex];

  function move(step: number) {
    if (items.length === 0) return;
    const next = (activeIndex + step + items.length) % items.length;
    setActive(next);
    document.getElementById(optionId(next))?.scrollIntoView({ block: "nearest" });
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      move(event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter" && activeItem) {
      event.preventDefault();
      onOpen(activeItem);
    }
  }

  return (
    <>
      <div className="border-border flex items-center gap-2.5 border-b px-4.5 py-4">
        <Search className="text-icon-secondary size-5 shrink-0" strokeWidth={2.25} aria-hidden />
        <input
          type="text"
          role="combobox"
          aria-label="Search"
          aria-expanded
          aria-controls={LIST_ID}
          aria-autocomplete="list"
          aria-activedescendant={activeItem ? optionId(activeIndex) : undefined}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Search employees, requests, or pages"
          className="text-body text-text-primary placeholder:text-text-placeholder min-w-0 flex-1 bg-transparent outline-none"
        />
        <kbd className="text-caption text-text-secondary border-border hidden rounded-xs border px-1.5 py-0.5 sm:inline-block">
          Esc
        </kbd>
      </div>
      <div
        id={LIST_ID}
        role="listbox"
        aria-label="Search results"
        className="max-h-96 overflow-y-auto p-2"
      >
        {results.length === 0 ? (
          <p className="text-body text-text-secondary px-3 py-8 text-center">
            No results for “{query.trim()}”.
          </p>
        ) : (
          results.map((group) => (
            <div key={group.label} role="group" aria-label={group.label}>
              <p className="text-caption text-text-secondary px-3 pt-3 pb-1">{group.label}</p>
              {group.items.map((item, position) => {
                const index = items.indexOf(item);
                const selected = index === activeIndex;
                const last = position === group.items.length - 1;
                return (
                  <div
                    key={item.id}
                    id={optionId(index)}
                    role="option"
                    aria-selected={selected}
                    onMouseMove={() => setActive(index)}
                    onClick={() => onOpen(item)}
                    className={cn("cursor-pointer rounded-sm px-3", selected && "bg-surface-muted")}
                  >
                    <span
                      className={cn(
                        "border-border flex items-center gap-3 border-b py-3",
                        (selected || last || index + 1 === activeIndex) && "border-transparent",
                      )}
                    >
                      <span className="text-body text-text-primary min-w-0 flex-1 truncate">
                        {item.label}
                      </span>
                      {item.meta ? (
                        <span className="text-caption text-text-secondary shrink-0">
                          {item.meta}
                        </span>
                      ) : null}
                    </span>
                  </div>
                );
              })}
            </div>
          ))
        )}
      </div>
      <div className="border-border text-caption text-text-secondary hidden gap-4 border-t px-4.5 py-2.5 sm:flex">
        <span>↑↓ to move</span>
        <span>Enter to open</span>
        <span>Esc to close</span>
      </div>
    </>
  );
}
