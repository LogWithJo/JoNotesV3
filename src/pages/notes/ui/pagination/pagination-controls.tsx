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
    <nav aria-label="Pagination">
      <Link
        to="/notes"
        disabled={!canGoBack}
        aria-disabled={!canGoBack}
        search={(prev) => ({
          ...prev,
          pagination: { ...prev.pagination, page: page - 1 },
        })}
      >
        Back
      </Link>

      {pageNumbers.map((num, idx) =>
        num === "..." ? (
          <span aria-hidden key={`ellipsis-${idx}`}>
            ...
          </span>
        ) : num === page ? (
          <span key={num} aria-current="page">
            {num}
          </span>
        ) : (
          <Link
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
        disabled={!canGoNext}
        aria-disabled={!canGoNext}
        search={(prev) => ({
          ...prev,
          pagination: { ...prev.pagination, page: page + 1 },
        })}
      >
        Next
      </Link>
    </nav>
  );
}

export default PaginationControls;
