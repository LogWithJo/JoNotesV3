import { useNavigate, useSearch } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useDebounceValue } from "usehooks-ts";

function NotesSearchBar() {
  const { filter } = useSearch({ from: "/_authenticated/notes" });
  const [search, setSearch] = useState(filter.search ?? "");
  const debounceQuery = useDebounceValue(search, 400);
  const navigate = useNavigate();

  useEffect(() => {
    const nextSearch = debounceQuery[0]?.trim() ?? "";
    const currentSearch = filter.search?.trim() ?? "";

    if (nextSearch === currentSearch) return;

    navigate({
      to: "/notes",
      search: (prev) => ({
        pagination: { ...prev.pagination, page: 1 },
        filter: {
          ...prev.filter,
          search: nextSearch || undefined,
        },
      }),
      replace: true,
    });
  }, [debounceQuery, filter.search, navigate]);

  return (
    <div className="relative flex-1"><span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#5A6479]">⌕</span><input className="h-10 w-full rounded-lg border border-[#D8DEE9] bg-white pl-9 pr-3 text-sm outline-none transition focus:border-[#3249D6] focus:ring-2 focus:ring-[#3249D6]/20" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search notes…" aria-label="Search notes" /></div>
  );
}

export default NotesSearchBar;
