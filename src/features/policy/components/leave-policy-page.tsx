"use client";

import Link from "next/link";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { PageHeader } from "@/components/shared/page-header";
import { Button, buttonVariants } from "@/components/ui/button";
import { formatDateTime } from "@/lib/format";
import { toast } from "@/lib/toast";
import { GlobalRules } from "./global-rules";
import { LeaveTypeTable } from "./leave-type-table";
import { usePolicyDraft } from "./policy-draft";
import { PolicyStatusPill } from "./policy-status";
import { TemplateBanner } from "./template-banner";

/**
 * Isi halaman jenis cuti & kebijakan (A-07, frame Figma 11, 11e, 11h, 11i): status aktif, jenis cuti,
 * aturan umum, dan reset ke template. Aktivasi lewat halaman preview dulu ("Review & activate").
 */
export function LeavePolicyPage() {
  const draft = usePolicyDraft();
  const { status, activatedAt, policy } = draft;

  let summary = "You have changes that aren't active yet.";
  if (status === "inactive") summary = "Employees can't request leave under this policy yet.";
  else if (status === "active" && activatedAt) {
    summary = `Active since ${formatDateTime(activatedAt)} · applies to ${policy.employeeCount} employees.`;
  }

  return (
    <>
      <PageHeader
        title="Leave types & policy"
        description={
          <>
            <PolicyStatusPill status={status} />
            <span>{summary}</span>
          </>
        }
        actions={
          status === "active" ? null : (
            <Link href="/admin/kebijakan/preview" className={buttonVariants()}>
              {status === "inactive" ? "Review & activate" : "Review & activate changes"}
            </Link>
          )
        }
      />
      <TemplateBanner
        action={
          <ConfirmDialog
            trigger={
              <Button variant="soft" size="sm" className="rounded-control self-start sm:self-auto">
                Reset to template
              </Button>
            }
            title="Reset to the Indonesian template?"
            description="Your changes to leave types and quotas will be replaced by the template. Employee balances do not change until you activate the policy."
            confirmLabel="Reset to template"
            tone="danger"
            onConfirm={() => {
              draft.resetToTemplate();
              toast.success("Leave types reset to the template.");
            }}
          />
        }
      />
      <LeaveTypeTable
        leaveTypes={draft.leaveTypes}
        highlightedId={draft.highlightedId}
        onChange={draft.updateLeaveTypes}
      />
      <GlobalRules settings={draft.settings} onChange={draft.updateSettings} />
    </>
  );
}
