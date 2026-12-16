import { beforeEach, describe, expect, it, vi } from "vitest";

const sonner = vi.hoisted(() => ({ success: vi.fn(), error: vi.fn() }));
vi.mock("sonner", () => ({ toast: sonner }));

import { DEFAULT_ERROR_MESSAGE, toast } from "./toast";

describe("toast", () => {
  beforeEach(() => vi.clearAllMocks());

  it("success meneruskan pesan ke sonner", () => {
    toast.success("Sari's request approved.");
    expect(sonner.success).toHaveBeenCalledWith("Sari's request approved.");
  });

  it("error tanpa pesan memakai copy bawaan", () => {
    toast.error();
    expect(sonner.error).toHaveBeenCalledWith(DEFAULT_ERROR_MESSAGE);
  });
});
