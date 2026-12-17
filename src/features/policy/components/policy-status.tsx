import { Pill } from "@/components/shared/pill";
import type { PolicyStatus } from "./policy-draft";

/** Badge status kebijakan di header: "Active" hijau atau "Not active" bergaris putus-putus */
export function PolicyStatusPill({ status }: { status: PolicyStatus }) {
  return status === "inactive" ? (
    <Pill tone="pending">Not active</Pill>
  ) : (
    <Pill tone="approved">Active</Pill>
  );
}
