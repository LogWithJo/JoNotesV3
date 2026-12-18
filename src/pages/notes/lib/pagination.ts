export function getPageNumbers(
  currentPage: number,
  totalPages: number,
  siblings = 1,
): (number | "...")[] {
  const range = (start: number, end: number) =>
    Array.from({ length: end - start + 1 }, (_, i) => start + i);

  const totalSlots = siblings * 2 + 5;
  if (totalPages <= totalSlots) return range(1, totalPages);

  const page = Math.min(Math.max(currentPage, 1), totalPages);
  const blockSize = siblings * 2 + 3;

  if (page <= siblings + 3) {
    return [...range(1, blockSize), "...", totalPages];
  }

  if (page >= totalPages - siblings - 2) {
    return [1, "...", ...range(totalPages - blockSize + 1, totalPages)];
  }

  return [
    1,
    "...",
    ...range(page - siblings, page + siblings),
    "...",
    totalPages,
  ];
}
