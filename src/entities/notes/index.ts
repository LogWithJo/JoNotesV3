export { offsetNotesQueryOptions, useInfiniteNotes } from "./api/use-notes";
export { allNotesQueryOptions } from "./api/all-notes";
export { notesKeys } from "./api/keys";
export {
  noteSchema,
  notesSchemaArray,
  noteIdSchema,
  notesFilterSchema,
  offsetNotesSchema,
  cursorNotesSchema,
  cursorCacheSchema,
  offsetPageRequestSchema,
  cursorPageRequestSchema,
  type NoteId,
  type Note,
  type NotesFilters,
  type OffsetNotes,
  type CursorNotes,
  type CursorCache,
  type OffsetPageRequest,
  type CursorPageRequest,
  type SortOptions,
} from "./model/notes.schema";
export { getCategoryCounts, getCategoryColor, type CategoryCount } from "./lib/get-unique-categories";
