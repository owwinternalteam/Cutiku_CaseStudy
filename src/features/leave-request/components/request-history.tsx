import { EmptyState } from "@/components/shared/empty-state";
import {
  ALL,
  applyHistoryFilters,
  filterByTypeAndYear,
  listYears,
  type HistoryFilters,
} from "../history-filter";
import { buildHistoryFilters } from "../history-filter-options";
import type { LeaveRequestSummary } from "../types";
import { HistoryFilterBar } from "./history-filter-bar";
import { HistoryPagination } from "./history-pagination";
import { RequestHistoryTable } from "./request-history-table";

type RequestHistoryProps = {
  requests: LeaveRequestSummary[];
  filters: HistoryFilters;
  currentYear: number;
};

/** Isi halaman riwayat (K-06): filter, tabel, paginasi, dan state kosong. */
export function RequestHistory({ requests, filters, currentYear }: RequestHistoryProps) {
  if (requests.length === 0) {
    return (
      <EmptyState
        title="No requests yet."
        description="Your leave, permit, and WFH requests will show up here."
        action={{ label: "Request leave or permit", href: "/pengajuan/baru" }}
      />
    );
  }

  const result = applyHistoryFilters(requests, filters);
  const value = { status: filters.status, type: filters.type, year: filters.year };
  const query = Object.fromEntries(
    Object.entries(value).filter(([key, v]) => v !== (key === "year" ? String(currentYear) : ALL)),
  );

  return (
    <>
      <HistoryFilterBar
        filters={buildHistoryFilters(
          filterByTypeAndYear(requests, filters),
          listYears(requests, currentYear),
        )}
        value={value}
      />
      {result.total === 0 ? (
        <EmptyState
          title="No requests match these filters."
          description="Try clearing a filter to see your other requests."
          action={{ label: "Reset filter", href: "/riwayat" }}
        />
      ) : (
        <>
          <RequestHistoryTable rows={result.rows} />
          <HistoryPagination
            shown={result.rows.length}
            total={result.total}
            page={result.page}
            pageCount={result.pageCount}
            query={query}
          />
        </>
      )}
    </>
  );
}
