"use client";

import { CircleMinus, Hourglass, UserPlus, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MetricCard } from "@/components/shared/metric-card";
import { PageHeader } from "@/components/shared/page-header";
import { Button, buttonVariants } from "@/components/ui/button";
import type { BalancePreview } from "../types";
import { ActivatePolicyDialog } from "./activate-policy-dialog";
import { AttentionBanner } from "./attention-banner";
import { BalancePreviewTable } from "./balance-preview-table";
import { usePolicyDraft } from "./policy-draft";

/**
 * Halaman preview saldo (frame Figma 11c): langkah wajib sebelum kebijakan diaktifkan,
 * dibuka dari tombol "Review & activate" di halaman Leave policy.
 */
export function BalancePreviewPage({ data }: { data: BalancePreview }) {
  const router = useRouter();
  const draft = usePolicyDraft();

  return (
    <>
      <PageHeader
        title="Balance preview"
        description={`This change affects ${data.employeeCount} employees. Check balances before activating.`}
        actions={
          <div className="flex gap-2">
            <Link href="/admin/kebijakan" className={buttonVariants({ variant: "outline" })}>
              ‹ Back to edit
            </Link>
            {/* Sudah aktif tanpa perubahan (dibuka lewat URL): tidak ada yang perlu diaktifkan */}
            {draft.status === "active" ? null : (
              <ActivatePolicyDialog
                trigger={<Button>Activate policy</Button>}
                employeeCount={data.employeeCount}
                activeTypeCount={draft.activeTypeCount}
                holidays={data.holidaySummary}
                onConfirm={() => {
                  draft.activate();
                  router.push("/admin/kebijakan");
                }}
              />
            )}
          </div>
        }
      />
      <div className="rounded-board bg-card grid gap-2 p-3 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          icon={Users}
          tone="violet"
          label="Employees affected"
          value={data.employeeCount}
          caption="active employees"
        />
        <MetricCard
          icon={UserPlus}
          tone="rose"
          label="Prorated"
          value={data.proratedCount}
          caption="joined this year"
        />
        <MetricCard
          icon={Hourglass}
          tone="orange"
          label="In waiting period"
          value={data.waitingCount}
          caption={`eligible after ${data.waitingPeriodMonths} months`}
        />
        <MetricCard
          icon={CircleMinus}
          tone="blue"
          label="Negative balances"
          value={data.negativeCount}
          caption={data.negativeCount === 0 ? "no issues detected" : "need a correction"}
        />
      </div>
      {data.attention ? (
        <AttentionBanner
          title="Check this one"
          message={data.attention.message}
          linkLabel={`View ${data.attention.employeeName} ›`}
          href="/admin/karyawan"
        />
      ) : null}
      <BalancePreviewTable rows={data.rows} employeeCount={data.employeeCount} />
    </>
  );
}
