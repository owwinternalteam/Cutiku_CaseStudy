import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { RequestStatus } from "@/domain/request-status";
import { StatusBadge } from "./status-badge";

describe("StatusBadge", () => {
  const cases: [RequestStatus, string, string][] = [
    ["pending", "Pending", "--gradient-kind-late"],
    ["approved", "Approved", "--gradient-status-approved"],
    ["rejected", "Rejected", "--gradient-kind-sick"],
    ["cancelled", "Cancelled", "text-text-tag-muted"],
    ["cancellation_pending", "Cancellation pending", "--gradient-kind-sick"],
    ["ongoing", "On leave", "--gradient-kind-wfh"],
    ["completed", "Completed", "text-text-tag"],
  ];

  it.each(cases)("status %s tampil sebagai %s dengan warna Figma", (status, label, colorClass) => {
    const html = renderToStaticMarkup(<StatusBadge status={status} />);
    expect(html).toContain(`>${label}<`);
    expect(html).toContain(colorClass);
  });

  it("badge bisa difokus untuk membuka tooltip penjelasan", () => {
    const html = renderToStaticMarkup(<StatusBadge status="pending" />);
    expect(html).toContain('tabindex="0"');
    expect(html).toContain('data-slot="tooltip-trigger"');
  });

  it("showHint={false}: badge polos tanpa tooltip", () => {
    const html = renderToStaticMarkup(<StatusBadge status="pending" showHint={false} />);
    expect(html).not.toContain("tabindex");
    expect(html).not.toContain("tooltip");
  });

  it("className tambahan ikut terpasang", () => {
    const html = renderToStaticMarkup(<StatusBadge status="pending" className="ml-auto" />);
    expect(html).toContain("ml-auto");
  });
});
