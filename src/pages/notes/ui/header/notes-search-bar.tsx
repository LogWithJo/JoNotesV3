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

  useEffect(() => {
    setSearch(filter.search ?? "");
  }, [filter.search]);

  return (
    <input
      type="search"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search..."
    />
  );
}

export default NotesSearchBar;
