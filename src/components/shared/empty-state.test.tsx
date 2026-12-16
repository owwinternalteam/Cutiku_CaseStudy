import { Bell } from "lucide-react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EmptyState } from "./empty-state";

describe("EmptyState", () => {
  it("gaya karyawan: judul dan keterangan tanpa ikon", () => {
    const html = renderToStaticMarkup(
      <EmptyState
        title="No notifications yet"
        description="Updates on your requests will appear here."
      />,
    );
    expect(html).toContain("No notifications yet");
    expect(html).toContain("Updates on your requests will appear here.");
    expect(html).not.toContain("<svg");
    expect(html).not.toContain("<a ");
  });

  it("gaya admin: ikon di lingkaran ungu dan judul besar", () => {
    const html = renderToStaticMarkup(<EmptyState title="No notifications yet." icon={Bell} />);
    expect(html).toContain("<svg");
    expect(html).toContain("--gradient-kind-annual");
    expect(html).toContain("text-heading");
  });

  it("tombol aksi jadi tautan", () => {
    const html = renderToStaticMarkup(
      <EmptyState
        title="No requests match these filters."
        action={{ label: "Reset filter", href: "/riwayat" }}
      />,
    );
    expect(html).toContain('href="/riwayat"');
    expect(html).toContain(">Reset filter<");
  });
});
