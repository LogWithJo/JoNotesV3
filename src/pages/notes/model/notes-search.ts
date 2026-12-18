import z from "zod";
import {
  notesFilterSchema,
  offsetPageRequestSchema,
} from "../../../entities/notes/model/notes.schema";

export const DEFAULT_NOTES_SEARCH = {
  pagination: {
    page: 1,
    limit: 10,
  },
  filter: {
    category: undefined,
    search: undefined,
    sort: "newest",
  },
} as const;

export const schema = z.object({
  pagination: offsetPageRequestSchema.default(DEFAULT_NOTES_SEARCH.pagination),
  filter: notesFilterSchema.default(DEFAULT_NOTES_SEARCH.filter),
});
