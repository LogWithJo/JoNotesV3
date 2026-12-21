import { useSuspenseQuery } from "@tanstack/react-query";
import { useSearch } from "@tanstack/react-router";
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

  return <nav></nav>;
}

export default PaginationControls;
