/** Preserve the original database array index and the original attempt's question set.
 * Appended questions carry a database-assigned introduction time. Only attempts
 * beginning at or after that time may display them. Sort display, not storage.
 */
export type RestoredTheoryQuestion = { sourcePosition?: number; introducedAt?: string };
export type IndexedTheoryQuestion<T> = { question: T; index: number };
export function scopeRestoredTheory<T extends RestoredTheoryQuestion>(
  entries: readonly IndexedTheoryQuestion<T>[],
  runCreatedAt?: string,
): IndexedTheoryQuestion<T>[] {
  const created = runCreatedAt === undefined ? Infinity : Date.parse(runCreatedAt);
  const pos = (q: T) => typeof q.sourcePosition === "number" && Number.isFinite(q.sourcePosition) ? q.sourcePosition : Infinity;
  return entries.filter(({ question }) => {
    if (question.introducedAt === undefined) return true;
    const introduced = Date.parse(question.introducedAt);
    return Number.isFinite(introduced) && created >= introduced;
  }).sort((a,b) => pos(a.question) - pos(b.question) || a.index - b.index);
}
