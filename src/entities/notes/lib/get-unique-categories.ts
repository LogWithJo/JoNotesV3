import type { Note } from "../model/notes.schema";

export interface CategoryCount {
  category: string;
  count: number;
}

export function getCategoryCounts(notes: Note[]): CategoryCount[] {
  const countsMap = new Map<string, number>();

  for (const note of notes) {
    const category = note.category.trim();
    if (!category) continue;

    countsMap.set(category, (countsMap.get(category) ?? 0) + 1);
  }

  return Array.from(countsMap.entries(), ([category, count]) => ({
    category,
    count,
  }));
}

const categoryColors = [
  "#3249D6",
  "#C23A3A",
  "#A86400",
  "#16805B",
  "#7A45A8",
  "#147A8A",
];

export function getCategoryColor(category: string): string {
  let hash = 0;
  for (const character of category)
    hash = (hash * 31 + character.charCodeAt(0)) | 0;
  return categoryColors[Math.abs(hash) % categoryColors.length];
}
