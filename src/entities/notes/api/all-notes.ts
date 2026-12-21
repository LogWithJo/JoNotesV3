import { queryOptions } from "@tanstack/react-query";
import { fetchNotesAll } from "./notes.api";
import { notesKeys } from "./keys";

export const allNotesQueryOptions = () =>
  queryOptions({
    queryKey: notesKeys.allList(),
    queryFn: ({ signal }) => fetchNotesAll(signal),
  });
