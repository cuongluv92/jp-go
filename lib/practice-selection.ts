export const practiceSizes = [5, 10, 15, 20, 30, "all"] as const;
export type PracticeSize = typeof practiceSizes[number];
export type PracticeOrder = "ordered" | "random";
export function practiceCount(size: PracticeSize, available: number): number {
  const total = Math.max(0, Math.floor(available));
  return size === "all" ? total : Math.min(size, total);
}
export function selectPracticeItems<T>(items: readonly T[], size: PracticeSize, order: PracticeOrder, random: () => number = Math.random): T[] {
  const list = [...items];
  if (order === "random") {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
  }
  return list.slice(0, practiceCount(size, list.length));
}
// Stable browsing order: create a fresh deterministic generator on each calculation.
export function seededPracticeRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
