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

  it("className tambahan ikut terpasang", () => {
    const html = renderToStaticMarkup(<StatusBadge status="pending" className="ml-auto" />);
    expect(html).toContain("ml-auto");
  });
});
