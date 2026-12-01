/** Match only one literal excerpt. Ignore formatting line breaks, never skip Japanese text. */
export function findReadingEvidence(passage: string, evidence: string): [number, number] | null {
  const positions: number[] = [];
  let searchable = "";
  for (let i = 0; i < passage.length; i++) {
    if (/\s/u.test(passage[i])) continue;
    searchable += passage[i];
    positions.push(i);
  }
  const needle = evidence.replace(/\s/gu, "");
  if (!needle) return null;
  const start = searchable.indexOf(needle);
  if (start < 0 || searchable.indexOf(needle, start + 1) >= 0) return null;
  return [positions[start], positions[start + needle.length - 1] + 1];
}
