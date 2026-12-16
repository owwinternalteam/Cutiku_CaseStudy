import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import type { LeavePolicy } from "../types";
import { GlobalRules } from "./global-rules";
import { LeaveTypeTable } from "./leave-type-table";
import { SetupStepper } from "./setup-stepper";
import { TemplateBanner } from "./template-banner";

/** Isi halaman jenis cuti & kebijakan (A-07, frame Figma "11 · Time Off › Leave policy"). */
export function LeavePolicyPage({ data }: { data: LeavePolicy }) {
  return (
    <>
      <SetupStepper steps={data.setupSteps} />
      <PageHeader
        title="Leave types & policy"
        description="Rules per type decide balance deductions and form validation for employees."
        actions={
          <div className="flex gap-2">
            <Button variant="outline">View preview</Button>
            <Button>Activate policy</Button>
          </div>
        }
      />
      <TemplateBanner />
      <LeaveTypeTable leaveTypes={data.leaveTypes} />
      <GlobalRules settings={data.globalSettings} />
    </>
  );
}
