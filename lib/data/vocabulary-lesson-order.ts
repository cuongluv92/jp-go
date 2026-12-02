import type { VocabWord } from "@/lib/types";

export function sortWordsForLessons(words: readonly VocabWord[]): VocabWord[] {
  return words
    .map((word, index) => ({ word, index }))
    .sort((a, b) => {
      const lessonA = a.word.lessonNo ?? Number.MAX_SAFE_INTEGER;
      const lessonB = b.word.lessonNo ?? Number.MAX_SAFE_INTEGER;
      if (lessonA !== lessonB) return lessonA - lessonB;

      const pageA = a.word.sourcePage ?? Number.MAX_SAFE_INTEGER;
      const pageB = b.word.sourcePage ?? Number.MAX_SAFE_INTEGER;
      if (pageA !== pageB) return pageA - pageB;

      return a.index - b.index;
    })
    .map(({ word }) => word);
}
