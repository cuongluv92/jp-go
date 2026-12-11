/**
 * A restored listening question may be appended without moving any saved index.
 * The introduction timestamp is assigned by the database during a verified import,
 * not by a client clock. Existing attempts retain their original question set.
 */
export type ListeningOrderQuestion = { label: string; introducedAt?: string };
export type IndexedListeningQuestion<T> = { question: T; index: number };

function orderOf(label: string): number {
  const m = /^問題([1-4])\s*·\s*Câu\s+(\d+)$/.exec(label);
  return m ? Number(m[1]) * 100 + Number(m[2]) : Number.MAX_SAFE_INTEGER;
}
export function scopeRestoredListening<T extends ListeningOrderQuestion>(
  entries: readonly IndexedListeningQuestion<T>[],
  runCreatedAt?: string,
): IndexedListeningQuestion<T>[] {
  const created = runCreatedAt === undefined ? Infinity : Date.parse(runCreatedAt);
  return entries.filter(({ question }) => {
    if (question.introducedAt === undefined) return true;
    const introduced = Date.parse(question.introducedAt);
    return Number.isFinite(introduced) && created >= introduced;
  }).sort((a,b) => orderOf(a.question.label) - orderOf(b.question.label) || a.index - b.index);
}
