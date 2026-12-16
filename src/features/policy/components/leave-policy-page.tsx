"use client";

import Link from "next/link";
import { useState } from "react";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { PageHeader } from "@/components/shared/page-header";
import { Button, buttonVariants } from "@/components/ui/button";
import { formatDateTime } from "@/lib/format";
import { toast } from "@/lib/toast";
import type { LeavePolicy } from "../types";
import { ActivatePolicyDialog } from "./activate-policy-dialog";
import { GlobalRules } from "./global-rules";
import { LeaveTypeTable } from "./leave-type-table";
import { SetupStepper } from "./setup-stepper";
import { TemplateBanner } from "./template-banner";

const DRAFT_DESCRIPTION =
  "Rules per type decide balance deductions and form validation for employees.";

/**
 * Isi halaman jenis cuti & kebijakan (A-07, frame Figma 11, 11d, 11e, 11h, 11i):
 * jenis cuti, aturan umum, reset ke template, dan aktivasi.
 * Sementara semua perubahan disimpan di state lokal. Simpan ke database lewat server action nanti.
 */
export function LeavePolicyPage({ data }: { data: LeavePolicy }) {
  const [leaveTypes, setLeaveTypes] = useState(data.leaveTypes);
  const [settings, setSettings] = useState(data.globalSettings);
  const [activatedAt, setActivatedAt] = useState(data.activatedAt);
  const [hasChanges, setHasChanges] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const upToDate = activatedAt !== null && !hasChanges;
  const markChanged = () => setHasChanges(true);

  return (
    <>
      {activatedAt === null ? <SetupStepper steps={data.setupSteps} /> : null}
      <PageHeader
        title="Leave types & policy"
        description={
          activatedAt === null
            ? DRAFT_DESCRIPTION
            : `Active since ${formatDateTime(activatedAt)} · applies to ${data.employeeCount} employees.`
        }
        actions={
          <div className="flex gap-2">
            <Link
              href="/admin/kebijakan/preview"
              className={buttonVariants({ variant: "outline" })}
            >
              View preview
            </Link>
            {upToDate ? (
              <Button disabled>No changes</Button>
            ) : (
              <ActivatePolicyDialog
                trigger={<Button>Activate policy</Button>}
                employeeCount={data.employeeCount}
                activeTypeCount={leaveTypes.filter((type) => type.active).length}
                holidays={data.holidaySummary}
                onConfirm={() => {
                  setActivatedAt(new Date());
                  setHasChanges(false);
                  setHighlightedId(null);
                }}
              />
            )}
          </div>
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
              setLeaveTypes(data.templateLeaveTypes);
              setHighlightedId(null);
              markChanged();
              toast.success("Leave types reset to the template.");
            }}
          />
        }
      />
      <LeaveTypeTable
        leaveTypes={leaveTypes}
        highlightedId={highlightedId}
        onChange={(next, savedId) => {
          setLeaveTypes(next);
          setHighlightedId(savedId ?? null);
          markChanged();
        }}
      />
      <GlobalRules
        settings={settings}
        onChange={(next) => {
          setSettings(next);
          markChanged();
        }}
      />
    </>
  );
}
