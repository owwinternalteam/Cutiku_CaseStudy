"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { GlobalSettings, LeavePolicy, LeaveType } from "../types";

/** inactive = belum pernah aktif, active = aktif tanpa perubahan, changed = aktif tapi ada perubahan */
export type PolicyStatus = "inactive" | "active" | "changed";

function usePolicyDraftState(initial: LeavePolicy) {
  const [leaveTypes, setLeaveTypes] = useState(initial.leaveTypes);
  const [settings, setSettings] = useState(initial.globalSettings);
  const [activatedAt, setActivatedAt] = useState(initial.activatedAt);
  const [hasChanges, setHasChanges] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  let status: PolicyStatus = "changed";
  if (activatedAt === null) status = "inactive";
  else if (!hasChanges) status = "active";

  return {
    policy: initial,
    leaveTypes,
    settings,
    activatedAt,
    highlightedId,
    status,
    activeTypeCount: leaveTypes.filter((type) => type.active).length,
    updateLeaveTypes(next: LeaveType[], savedId?: string) {
      setLeaveTypes(next);
      setHighlightedId(savedId ?? null);
      setHasChanges(true);
    },
    resetToTemplate() {
      setLeaveTypes(initial.templateLeaveTypes);
      setHighlightedId(null);
      setHasChanges(true);
    },
    updateSettings(next: GlobalSettings) {
      setSettings(next);
      setHasChanges(true);
    },
    activate() {
      setActivatedAt(new Date());
      setHasChanges(false);
      setHighlightedId(null);
    },
  };
}

type PolicyDraft = ReturnType<typeof usePolicyDraftState>;

const PolicyDraftContext = createContext<PolicyDraft | null>(null);

/**
 * Draf kebijakan yang dipakai bersama halaman Leave policy dan Balance preview, supaya perubahan
 * dan status aktif tidak hilang saat bolak-balik. Dipasang di layout `/admin/kebijakan`.
 * Sementara di state lokal (hilang saat refresh). Simpan ke database lewat server action nanti.
 */
export function PolicyDraftProvider({
  initial,
  children,
}: {
  initial: LeavePolicy;
  children: ReactNode;
}) {
  const draft = usePolicyDraftState(initial);
  return <PolicyDraftContext.Provider value={draft}>{children}</PolicyDraftContext.Provider>;
}

export function usePolicyDraft(): PolicyDraft {
  const draft = useContext(PolicyDraftContext);
  if (!draft) throw new Error("usePolicyDraft harus dipakai di dalam PolicyDraftProvider");
  return draft;
}
