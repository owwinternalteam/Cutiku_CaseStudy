"use client";

import { CircleMinus, Hourglass, UserPlus, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button, buttonVariants } from "@/components/ui/button";
import type { BalancePreview } from "../types";
import { ActivatePolicyDialog } from "./activate-policy-dialog";
import { AttentionBanner } from "./attention-banner";
import { BalancePreviewTable } from "./balance-preview-table";
import { MetricCard } from "./metric-card";
import { SetupStepper } from "./setup-stepper";

/** Halaman preview saldo sebelum aktivasi (frame Figma 11c, langkah 6 setup awal). */
export function BalancePreviewPage({ data }: { data: BalancePreview }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);

  return (
    <>
      <SetupStepper steps={data.setupSteps} />
      <PageHeader
        title="Balance preview"
        description={`This change affects ${data.employeeCount} employees. Check balances before activating.`}
        actions={
          <div className="flex gap-2">
            <Link href="/admin/kebijakan" className={buttonVariants({ variant: "outline" })}>
              ‹ Back to fix
            </Link>
            <Button onClick={() => setConfirming(true)}>Activate policy</Button>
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
      <ActivatePolicyDialog
        open={confirming}
        onOpenChange={setConfirming}
        employeeCount={data.employeeCount}
        activeTypeCount={data.activeTypeCount}
        holidays={data.holidaySummary}
        onConfirm={() => router.push("/admin/kebijakan")}
      />
    </>
  );
}
