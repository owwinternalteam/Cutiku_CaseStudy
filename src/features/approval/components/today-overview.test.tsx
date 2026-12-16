import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getTodayOverview } from "../queries";
import { TodayOverview } from "./today-overview";

describe("TodayOverview", () => {
  it("menampilkan daftar dan antrian kalau ada data (Figma 08)", async () => {
    const html = renderToStaticMarkup(<TodayOverview data={await getTodayOverview()} />);
    expect(html).toContain("Who&#x27;s out of office today");
    expect(html).not.toContain("Everyone is in today");
  });

  it("menampilkan papan kosong kalau semua di kantor dan antrian kosong (Figma 08b)", async () => {
    const data = await getTodayOverview();
    const empty = {
      ...data,
      counts: { outOfOffice: 0, overdue: 0, queue: 0, cancellation: 0 },
      absentees: [],
      nextInQueue: [],
    };
    const html = renderToStaticMarkup(<TodayOverview data={empty} />);
    expect(html).toContain("Everyone is in today and the queue is empty.");
    expect(html).toContain('href="/admin/kalender"');
    expect(html).not.toContain("waiting more than");
  });
});
