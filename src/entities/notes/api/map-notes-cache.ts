import {
  cursorCacheSchema,
  offsetNotesSchema,
  type Note,
} from '../model/notes.schema';

type CacheEntry = [readonly unknown[], unknown];

type MapNotesResult = {
  data: unknown;
  snapshot: CacheEntry | null;
};

export const mapNotesCache = (
  noteId: number,
  cache: CacheEntry,
  transform: (items: Note[]) => Note[],
): MapNotesResult => {
  const [queryKey, rawData] = cache;
  if (!rawData) return { data: rawData, snapshot: null };

  // 1. Infinite / cursor cache
  const cursorParse = cursorCacheSchema.safeParse(rawData);
  if (cursorParse.success) {
    const hasNote = cursorParse.data.pages.some((page) =>
      page.items.some((note) => note.id === noteId),
    );
    if (!hasNote) return { data: rawData, snapshot: null };

    const pages = cursorParse.data.pages.map((page) => ({
      ...page,
      items: transform(page.items),
    }));

    return {
      data: { ...cursorParse.data, pages },
      snapshot: [queryKey, rawData],
    };
  }

  // 2. Offset / paginated cache
  const offsetParse = offsetNotesSchema.safeParse(rawData);
  if (offsetParse.success) {
    const hasNote = offsetParse.data.items.some((note) => note.id === noteId);
    if (!hasNote) return { data: rawData, snapshot: null };

    return {
      data: {
        ...offsetParse.data,
        items: transform(offsetParse.data.items),
      },
      snapshot: [queryKey, rawData],
    };
  }

  return { data: rawData, snapshot: null };
};
