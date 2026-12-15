import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "cutiku:sidebar-collapsed";
const CHANGE_EVENT = "cutiku:sidebar-collapsed-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

const readCollapsed = () => window.localStorage.getItem(STORAGE_KEY) === "true";
// Di server selalu terbuka, supaya HTML awal sama dan tidak hydration mismatch.
const readServer = () => false;

/** Status sidebar desktop (terbuka atau mode ikon), disimpan di localStorage. */
export function useSidebarCollapsed() {
  const collapsed = useSyncExternalStore(subscribe, readCollapsed, readServer);
  const toggle = useCallback(() => {
    window.localStorage.setItem(STORAGE_KEY, String(!readCollapsed()));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);
  return { collapsed, toggle };
}
