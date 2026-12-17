import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { FilterBar, type FilterDefinition } from "./index";

const FILTERS: FilterDefinition[] = [
  {
    key: "status",
    label: "Status",
    options: [
      { value: "all", label: "All statuses", count: 14 },
      { value: "approved", label: "Approved", count: 1 },
    ],
  },
  {
    key: "kind",
    label: "Leave type",
    options: [
      { value: "all", label: "All types" },
      { value: "sick", label: "Sick leave" },
    ],
  },
];

function render(value: Record<string, string>, variant?: "solid") {
  return renderToStaticMarkup(
    <FilterBar
      filters={FILTERS}
      value={value}
      onChange={() => undefined}
      {...(variant ? { variant } : {})}
    />,
  );
}

describe("FilterBar", () => {
  it("tanpa filter aktif: chip menampilkan opsi bawaan, tanpa tombol reset", () => {
    const html = render({});
    expect(html).toContain('aria-label="Filters"');
    expect(html).toContain('aria-label="Status: All statuses"');
    expect(html).toContain("All types");
    expect(html).not.toContain("Reset filter");
  });

  it("ada filter aktif: chip menampilkan opsi terpilih dan tombol reset muncul", () => {
    const html = render({ status: "approved", kind: "sick" });
    expect(html).toContain('aria-label="Status: Approved"');
    expect(html).toContain("Sick leave");
    expect(html).toContain("Reset filter");
  });

  it("gaya solid: chip aktif menyebut nama filter dan berlatar hitam, reset berupa teks", () => {
    const html = render({ status: "approved" }, "solid");
    expect(html).toContain(">Status: Approved<");
    expect(html).toContain("bg-surface-inverse");
    expect(html).toContain("Reset filter");
    expect(html).not.toContain("rounded-control border-border bg-surface-default text-body");
  });

  it("gaya solid tanpa filter aktif: chip putih dengan opsi bawaan", () => {
    const html = render({}, "solid");
    expect(html).toContain(">All statuses<");
    expect(html).not.toContain("bg-surface-inverse");
  });

  it("nilai yang tidak dikenal jatuh ke opsi pertama", () => {
    const html = render({ status: "unknown" });
    expect(html).toContain('aria-label="Status: All statuses"');
  });
});
