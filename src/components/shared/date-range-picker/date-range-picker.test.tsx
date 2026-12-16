import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { DateRangePicker } from ".";
import { MonthCalendar } from "./month-calendar";

const noop = () => undefined;

describe("DateRangePicker", () => {
  it("menampilkan label dan tanggal terpilih, placeholder kalau kosong", () => {
    const html = renderToStaticMarkup(
      <DateRangePicker value={{ start: new Date(2026, 11, 16) }} onChange={noop} />,
    );
    expect(html).toContain("Start date");
    expect(html).toContain("End date");
    expect(html).toContain("16 Dec 2026");
    expect(html).toContain("Select date");
  });
});

describe("MonthCalendar", () => {
  const html = renderToStaticMarkup(
    <MonthCalendar
      selected={new Date(2026, 11, 16)}
      holidays={[new Date(2026, 11, 25)]}
      teamOff={[new Date(2026, 11, 17)]}
      minDate={new Date(2026, 11, 3)}
      onSelect={noop}
    />,
  );

  it("menampilkan bulan dari tanggal terpilih", () => {
    expect(html).toContain("December 2026");
  });

  it("menandai tanggal terpilih, libur, rekan off, dan tanggal yang tidak bisa dipilih", () => {
    expect(html).toMatch(/aria-selected="true"><button[^>]*data-date="2026-12-16"/);
    expect(html).toContain('aria-label="Friday 25 December 2026, holiday"');
    expect(html).toContain('aria-label="Thursday 17 December 2026, teammates off"');
    expect(html).toMatch(/data-date="2026-12-02"[^>]*aria-disabled="true"/);
  });

  it("hanya tanggal terpilih yang bisa di-Tab (roving focus)", () => {
    expect(html.match(/tabindex="0"/g)).toHaveLength(1);
    expect(html).toMatch(/data-date="2026-12-16" tabindex="0"/);
  });
});
