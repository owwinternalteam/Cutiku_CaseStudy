import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CalendarMonth, type CalendarEvent } from "./index";

const DEC = (day: number) => new Date(2026, 11, day);

function leave(id: string, day: number, name: string): CalendarEvent {
  return { id, date: DEC(day), label: `${name} · Leave`, kind: "leave" };
}

function render(events: CalendarEvent[]) {
  return renderToStaticMarkup(
    <CalendarMonth
      month={DEC(1)}
      today={DEC(3)}
      events={events}
      holidays={[
        { date: DEC(24), name: "Christmas collective leave", note: "Deducts 1 day annual leave" },
      ]}
      note="Reasons and sick leave types are not shown."
    />,
  );
}

describe("CalendarMonth", () => {
  it("menampilkan bulan, legenda, libur, dan keterangan", () => {
    const html = render([]);
    expect(html).toContain('aria-label="December 2026"');
    expect(html).toContain("Late arrival / early leave");
    expect(html).toContain("Christmas collective leave");
    expect(html).toContain("Deducts 1 day annual leave");
    expect(html).toContain("Reasons and sick leave types are not shown.");
    // Desember 2026 mulai Selasa: Senin 30 November ikut tampil, 5 minggu = 35 sel
    expect(html.match(/<li/g)).toHaveLength(35 + 5);
  });

  it("hari sibuk: 'N out' dan sisa entri jadi '+N more'", () => {
    const html = render([
      leave("1", 17, "Rina"),
      leave("2", 17, "Andi"),
      leave("3", 17, "Dewi"),
      leave("4", 17, "Fajar"),
    ]);
    expect(html).toContain("4 out");
    expect(html).toContain("Dewi · Leave");
    expect(html).not.toContain("Fajar · Leave");
    expect(html).toContain("+1 more");
  });

  it("entri pending digambar garis putus-putus", () => {
    const html = render([{ ...leave("1", 9, "Dewi"), pending: true }]);
    expect(html).toContain("border-dashed");
    expect(html).not.toContain("out<");
  });

  it("hari berentri jadi tombol kalau ada isi popover, hari kosong tidak", () => {
    const html = renderToStaticMarkup(
      <CalendarMonth
        month={DEC(1)}
        today={DEC(3)}
        events={[leave("1", 9, "Dewi")]}
        renderDayDetail={() => "Detail"}
      />,
    );
    expect(html.match(/<button/g)).toHaveLength(1);
    expect(html).toContain('aria-haspopup="dialog"');
  });
});
