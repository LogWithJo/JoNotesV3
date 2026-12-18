import type { Note } from "../../../entities/notes";
import type {
  NotesFilters,
  SortOptions,
} from "../../../entities/notes/model/notes.schema";

export type SortedNotes = {
  pinned: Note[];
  unpinned: Note[];
};

const comparators: Record<SortOptions, (a: Note, b: Note) => number> = {
  newest: (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
  oldest: (a, b) => a.createdAt.getTime() - b.createdAt.getTime(),
  az: (a, b) => a.title.localeCompare(b.title),
  za: (a, b) => b.title.localeCompare(a.title),
};

export const sortNotes = (
  notes: Note[],
  { category, search, sort }: NotesFilters,
): SortedNotes => {
  const query = search?.toLowerCase();
  const categoryQuery = category?.toLowerCase();

  const compare = (a: Note, b: Note) => comparators[sort](a, b) || a.id - b.id;

  const filtered = notes.filter((note) => {
    if (categoryQuery && note.category.toLowerCase() !== categoryQuery) {
      return false;
    }
    if (
      query &&
      !note.title.toLowerCase().includes(query) &&
      !note.content.toLowerCase().includes(query)
    ) {
      return false;
    }
    return true;
  });

  if (query) {
    return { pinned: [], unpinned: filtered.sort(compare) };
  }

  const pinned: Note[] = [];
  const unpinned: Note[] = [];

  for (const note of filtered) {
    (note.isPin ? pinned : unpinned).push(note);
  }

  return {
    pinned: pinned.sort(compare),
    unpinned: unpinned.sort(compare),
  };
};
