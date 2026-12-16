import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ConfirmDialog } from "./confirm-dialog";
import { ReasonField } from "./reason-field";

describe("ConfirmDialog", () => {
  it("dialog tertutup: hanya tombol pemicu yang tampil", () => {
    const html = renderToStaticMarkup(
      <ConfirmDialog
        trigger={<button type="button">Cancel request</button>}
        title="Cancel this request?"
        description="2 days will be returned to your balance."
        confirmLabel="Yes, cancel"
        cancelLabel="Go back"
        tone="danger"
        onConfirm={() => undefined}
      />,
    );
    expect(html).toContain("Cancel request");
    expect(html).not.toContain("Cancel this request?");
  });
});

describe("ReasonField", () => {
  it("menampilkan label dan menghubungkannya ke kolom", () => {
    const html = renderToStaticMarkup(
      <ReasonField label="Note for employee (optional)" value="" onChange={() => undefined} />,
    );
    expect(html).toContain("Note for employee (optional)");
    expect(html).toMatch(/<label for="([^"]+)".*<textarea id="\1"/);
    expect(html).not.toContain("aria-invalid");
  });

  it("menampilkan pesan error merah dan menandai kolom tidak valid", () => {
    const html = renderToStaticMarkup(
      <ReasonField
        label="Rejection reason"
        value=""
        onChange={() => undefined}
        error="Write a reason so the employee knows why it was rejected."
      />,
    );
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain("border-destructive");
    expect(html).toContain("Write a reason so the employee knows why it was rejected.");
  });
});
