import {
  cursorCacheSchema,
  offsetNotesSchema,
  type Note,
} from '../model/notes.schema';

type CacheEntry = [readonly unknown[], unknown];

type MapNotesResult = {
  mappedCache: unknown;
  snapshot: CacheEntry | null;
};

export const mapNotesCache = (
  noteId: number,
  cache: CacheEntry,
  transform: (items: Note[]) => Note[],
): MapNotesResult => {
  const [queryKey, rawData] = cache;
  if (!rawData) return { mappedCache: rawData, snapshot: null };

  // 1. Infinite / cursor cache
  const cursorParse = cursorCacheSchema.safeParse(rawData);
  if (cursorParse.success) {
    const hasNote = cursorParse.data.pages.some((page) =>
      page.items.some((note) => note.id === noteId),
    );
    if (!hasNote) return { mappedCache: rawData, snapshot: null };

    const pages = cursorParse.data.pages.map((page) => ({
      ...page,
      items: transform(page.items),
    }));

    return {
      mappedCache: { ...cursorParse.data, pages },
      snapshot: [queryKey, rawData],
    };
  }

  // 2. Offset / paginated cache
  const offsetParse = offsetNotesSchema.safeParse(rawData);
  if (offsetParse.success) {
    const hasNote = offsetParse.data.items.some((note) => note.id === noteId);
    if (!hasNote) return { mappedCache: rawData, snapshot: null };

    return {
      mappedCache: {
        ...offsetParse.data,
        items: transform(offsetParse.data.items),
      },
      snapshot: [queryKey, rawData],
    };
  }

  return { mappedCache: rawData, snapshot: null };
};
