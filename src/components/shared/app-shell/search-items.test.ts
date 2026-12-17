import { describe, expect, it } from "vitest";
import { filterSearchGroups, pageSearchGroup, type SearchGroup } from "./search-items";

const GROUPS: SearchGroup[] = [
  {
    label: "Employees",
    items: [
      {
        id: "ra",
        label: "Rina Anggraini",
        meta: "Marketing",
        keywords: "rina@company.com",
        href: "/a",
      },
      {
        id: "aw",
        label: "Andi Wijaya",
        meta: "Marketing",
        keywords: "andi@company.com",
        href: "/b",
      },
      { id: "hg", label: "Hendra Gunawan", meta: "Engineering", href: "/c" },
    ],
  },
  { label: "Pages", items: [{ id: "p", label: "Calendar", meta: "Page", href: "/d" }] },
];

describe("filterSearchGroups", () => {
  it("mencocokkan nama, meta, dan kata tambahan tanpa peduli huruf besar", () => {
    const result = filterSearchGroups(GROUPS, "ANDI@", 5);
    expect(result).toEqual([{ label: "Employees", items: [GROUPS[0]?.items[1]] }]);
  });

  it("semua kata harus cocok", () => {
    const result = filterSearchGroups(GROUPS, "marketing rina", 5);
    expect(result[0]?.items.map((item) => item.id)).toEqual(["ra"]);
  });

  it("membuang grup kosong dan membatasi jumlah per grup", () => {
    expect(filterSearchGroups(GROUPS, "zzz", 5)).toEqual([]);
    expect(filterSearchGroups(GROUPS, "", 2)[0]?.items).toHaveLength(2);
  });
});

describe("pageSearchGroup", () => {
  it("berisi halaman admin yang sudah jadi, tanpa menu Soon", () => {
    const labels = pageSearchGroup("admin").items.map((item) => item.label);
    expect(labels).toContain("Employees");
    expect(labels).toContain("Approvals");
    expect(labels).not.toContain("Payroll");
  });
});
