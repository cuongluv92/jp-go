// A stable permutation for a print session. No changes to source data or study order.
export function shuffledReview<T>(items: readonly T[], seed: number): T[] {
  const result = [...items];
  let state = seed >>> 0;
  for (let i = result.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = Math.floor(state / 4294967296 * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  if (result.length > 1 && result.every((item, i) => item === items[i])) result.push(result.shift()!);
  return result;
}
export function reviewPages<T>(items: readonly T[], size: number): T[][] {
  const limit = Math.max(1, Math.floor(size));
  return Array.from({length: Math.ceil(items.length / limit)}, (_, i) => items.slice(i * limit, (i + 1) * limit));
}

export type ReviewShuffleScope = "page"|"all";
/** One global permutation, sliced back into the original group boundaries. */
export function reviewGroupOrder<T>(groups:readonly (readonly T[])[],seed:number,scope:ReviewShuffleScope): (T[]|undefined)[]{
 if(scope==="page")return groups.map(()=>undefined);
 const ordered=shuffledReview(groups.flat(),seed);
 let offset=0;
 return groups.map(group=>{const result=ordered.slice(offset,offset+group.length);offset+=group.length;return result;});
}
