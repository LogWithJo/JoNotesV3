import { useSuspenseQuery } from "@tanstack/react-query";
import { useSearch, Link } from "@tanstack/react-router";
import { offsetNotesQueryOptions } from "../../../../entities/notes";
import { getPageNumbers } from "../../lib/pagination";

function PaginationControls() {
  const { pagination, filter } = useSearch({ from: "/_authenticated/notes" });
  const { data } = useSuspenseQuery(
    offsetNotesQueryOptions(pagination, filter),
  );
  const pageNumbers = getPageNumbers(data.page, data.totalPages);
  return (
    <nav>
      <Link
        to="/notes"
        disabled={data.page <= 1}
        aria-disabled={data.page <= 1}
        search={(prev) => ({
          ...prev,
          pagination: { ...prev.pagination, page: data.page - 1 },
        })}
      >
        Back
      </Link>

      {pageNumbers.map((num, idx) =>
        num === "..." ? (
          <span aria-hidden key={`ellipsis-${idx}`}>
            ...
          </span>
        ) : num === data.page ? (
          <span key={num} aria-current="page">
            {num}
          </span>
        ) : (
          <Link
            to="."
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
        disabled={data.page >= data.totalPages}
        aria-disabled={data.page >= data.totalPages}
        search={(prev) => ({
          ...prev,
          pagination: { ...prev.pagination, page: data.page + 1 },
        })}
      >
        Next
      </Link>
    </nav>
  );
}

export default PaginationControls;
