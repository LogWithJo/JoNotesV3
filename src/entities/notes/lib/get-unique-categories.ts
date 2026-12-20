import type { Note } from "../model/notes.schema";

export interface CategoryCount {
  category: string;
  count: number;
}

export function getCategoryCounts(notes: Note[]): CategoryCount[] {
  const countsMap = new Map<string, number>();

  for (const note of notes) {
    const category = note.category.trim();
    if (!category) continue; // skip empty strings if needed

    countsMap.set(category, (countsMap.get(category) ?? 0) + 1);
  }

  return Array.from(countsMap.entries(), ([category, count]) => ({
    category,
    count,
  }));
}
