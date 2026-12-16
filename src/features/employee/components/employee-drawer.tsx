"use client";

import { X } from "lucide-react";
import { useState } from "react";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { SegmentedTabs } from "@/components/shared/segmented-tabs";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatShortDate } from "@/lib/format";
import type { ActivityEntry, Employee } from "../types";
import { ActivityTab } from "./activity-tab";
import { BalanceTab } from "./balance-tab";
import { ProfileTab } from "./profile-tab";
import type { EmployeeActions } from "./use-employee-directory";

type DrawerTab = "profile" | "balance" | "activity";

const TABS: { value: DrawerTab; label: string }[] = [
  { value: "profile", label: "Profile" },
  { value: "balance", label: "Balance & WFH" },
  { value: "activity", label: "Activity log" },
];

type EmployeeDrawerProps = {
  /** null = drawer tertutup */
  employee: Employee | null;
  employees: Employee[];
  teams: string[];
  activity: ActivityEntry[];
  actions: EmployeeActions;
  onClose: () => void;
};

/** Drawer detail karyawan (Figma 13b, 13f, 13h): profil, saldo & WFH, riwayat aktivitas. */
export function EmployeeDrawer({
  employee,
  employees,
  teams,
  activity,
  actions,
  onClose,
}: EmployeeDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>("balance");

  return (
    <Sheet
      open={employee !== null}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
          setTab("balance");
        }
      }}
    >
      <SheetContent hideClose className="gap-0 overflow-hidden p-0 sm:max-w-135">
        {employee ? (
          <>
            <header className="border-border flex flex-col gap-4 border-b px-6 pt-6 pb-4">
              <div className="flex items-start gap-3">
                <PersonAvatar name={employee.name} className="rounded-full" />
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <SheetTitle className="text-heading pr-0 font-normal">{employee.name}</SheetTitle>
                  <SheetDescription className="text-caption">
                    {employee.email} · {employee.team} · joined {formatShortDate(employee.joinDate)}
                  </SheetDescription>
                </div>
                <SheetClose
                  aria-label="Close"
                  className="bg-surface-muted text-icon-primary focus-visible:ring-ring flex size-8 shrink-0 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:outline-none"
                >
                  <X className="size-4" strokeWidth={2.25} />
                </SheetClose>
              </div>
              <div className="self-start">
                <SegmentedTabs label="Employee detail" tabs={TABS} value={tab} onChange={setTab} />
              </div>
            </header>
            {tab === "profile" ? (
              <ProfileTab
                key={employee.id}
                employee={employee}
                employees={employees}
                teams={teams}
                actions={actions}
              />
            ) : null}
            {tab === "balance" ? (
              <BalanceTab
                key={employee.id}
                employee={employee}
                activity={activity}
                actions={actions}
                onShowLog={() => setTab("activity")}
              />
            ) : null}
            {tab === "activity" ? (
              <ActivityTab employeeId={employee.id} activity={activity} />
            ) : null}
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
