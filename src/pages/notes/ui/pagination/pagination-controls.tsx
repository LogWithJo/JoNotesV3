import { useSuspenseQuery } from "@tanstack/react-query";
import { useSearch, Link } from "@tanstack/react-router";
import { offsetNotesQueryOptions } from "../../../../entities/notes";
import { getPageNumbers } from "../../lib/pagination";

function PaginationControls() {
  const { pagination, filter } = useSearch({ from: "/_authenticated/notes" });
  const { data } = useSuspenseQuery(
    offsetNotesQueryOptions(pagination, filter),
  );

  const { page, totalPages } = data;
  const hasPages = totalPages > 0;
  const canGoBack = hasPages && page > 1;
  const canGoNext = hasPages && page < totalPages;

  if (!hasPages) return null;

  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <nav className="flex items-center gap-1" aria-label="Pagination">
      <Link
        to="/notes"
        className="pagination-button"
        disabled={!canGoBack}
        aria-disabled={!canGoBack}
        search={(prev) => ({
          ...prev,
          pagination: { ...prev.pagination, page: page - 1 },
        })}
      >
        ‹ <span className="hidden sm:inline">Previous</span>
      </Link>

      {pageNumbers.map((num, idx) =>
        num === "..." ? (
          <span className="px-2 text-sm text-[#5A6479]" aria-hidden key={`ellipsis-${idx}`}>
            ...
          </span>
        ) : num === page ? (
          <span className="pagination-button pagination-button-active" key={num} aria-current="page">
            {num}
          </span>
        ) : (
          <Link className="pagination-button"
            to="/notes"
            key={num}
            search={(prev) => ({
              ...prev,
              pagination: { ...prev.pagination, page: num },
            })}
          >
            {num}
          </Link>
        ),
      )}

      <Link
        to="/notes"
        className="pagination-button"
        disabled={!canGoNext}
        aria-disabled={!canGoNext}
        search={(prev) => ({
          ...prev,
          pagination: { ...prev.pagination, page: page + 1 },
        })}
      >
        <span className="hidden sm:inline">Next</span> ›
      </Link>
    </nav>
  );
}

export default PaginationControls;
