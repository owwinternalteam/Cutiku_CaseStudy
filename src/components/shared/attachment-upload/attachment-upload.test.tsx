import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AttachmentUpload } from ".";
import { FileRow } from "./file-row";

const noop = () => undefined;
const scan = (size: number) => new File([new Uint8Array(size)], "doctors-note-scan.pdf");

describe("AttachmentUpload", () => {
  it("kosong: label, ajakan seret/pilih, dan batas tipe & ukuran", () => {
    const html = renderToStaticMarkup(
      <AttachmentUpload
        label="Attachment (doctor's note) · Required"
        value={null}
        onChange={noop}
      />,
    );
    expect(html).toContain("Attachment (doctor&#x27;s note) · Required");
    expect(html).toContain("Drag a file here or choose file");
    expect(html).toContain("JPG, PNG or PDF, max 5 MB.");
    expect(html).toContain('accept="image/jpeg,image/png,application/pdf"');
  });

  it("file valid tampil sebagai baris file", () => {
    const html = renderToStaticMarkup(
      <AttachmentUpload label="Attachment" value={scan(2048)} onChange={noop} />,
    );
    expect(html).toContain("doctors-note-scan.pdf");
    expect(html).toContain("2 KB");
    expect(html).toContain('aria-label="Remove doctors-note-scan.pdf"');
  });

  it("error dari form: kotak merah dan pesan terhubung ke input", () => {
    const html = renderToStaticMarkup(
      <AttachmentUpload
        label="Attachment"
        value={null}
        onChange={noop}
        error="Attach a doctor's note."
      />,
    );
    expect(html).toContain("border-destructive");
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain("Attach a doctor&#x27;s note.");
  });
});

describe("FileRow", () => {
  it("file ditolak tampil merah dengan nama dan ukuran sebaris", () => {
    const html = renderToStaticMarkup(
      <FileRow file={scan(3 * 1024 * 1024)} rejected onRemove={noop} />,
    );
    expect(html).toContain("bg-surface-danger-tint");
    expect(html).toContain("doctors-note-scan.pdf · 3 MB");
  });
});
