"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/format";
import type { LeavePolicy } from "../types";
import { ActivatePolicyDialog } from "./activate-policy-dialog";
import { GlobalRules } from "./global-rules";
import { LeaveTypeTable } from "./leave-type-table";
import { SetupStepper } from "./setup-stepper";
import { TemplateBanner } from "./template-banner";

const DRAFT_DESCRIPTION =
  "Rules per type decide balance deductions and form validation for employees.";

/**
 * Isi halaman jenis cuti & kebijakan (A-07, frame Figma 11, 11d, 11e, 11i): jenis cuti, aturan umum, dan aktivasi.
 * Sementara semua perubahan disimpan di state lokal. Simpan ke database lewat server action nanti.
 */
export function LeavePolicyPage({ data }: { data: LeavePolicy }) {
  const [leaveTypes, setLeaveTypes] = useState(data.leaveTypes);
  const [settings, setSettings] = useState(data.globalSettings);
  const [activatedAt, setActivatedAt] = useState(data.activatedAt);
  const [hasChanges, setHasChanges] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);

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
            <Button variant="outline">View preview</Button>
            <Button disabled={upToDate} onClick={() => setConfirming(true)}>
              {upToDate ? "No changes" : "Activate policy"}
            </Button>
          </div>
        }
      />
      <TemplateBanner />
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
      <ActivatePolicyDialog
        open={confirming}
        onOpenChange={setConfirming}
        employeeCount={data.employeeCount}
        activeTypeCount={leaveTypes.filter((type) => type.active).length}
        holidays={data.holidaySummary}
        onConfirm={() => {
          setActivatedAt(new Date());
          setHasChanges(false);
          setHighlightedId(null);
        }}
      />
    </>
  );
}
