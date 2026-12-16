import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ErrorState } from "./error-state";

describe("ErrorState", () => {
  it("koneksi putus: ikon merah dan tombol coba lagi", () => {
    const html = renderToStaticMarkup(<ErrorState kind="network" onRetry={() => undefined} />);
    expect(html).toContain('role="alert"');
    expect(html).toContain("You&#x27;re offline");
    expect(html).toContain("--gradient-overdue");
    expect(html).toContain('<button type="button"');
    expect(html).toContain(">Try again<");
  });

  it("server gagal tanpa onRetry: tanpa tombol", () => {
    const html = renderToStaticMarkup(<ErrorState kind="server" />);
    expect(html).toContain("Something went wrong");
    expect(html).not.toContain("<button");
  });

  it("sesi habis: tautan ke halaman login", () => {
    const html = renderToStaticMarkup(<ErrorState kind="session" onRetry={() => undefined} />);
    expect(html).toContain("Your session has expired");
    expect(html).toContain('href="/login"');
    expect(html).toContain(">Log in again<");
    expect(html).not.toContain("Try again");
  });
});
