import type { JlptLevel, VocabWord } from "@/lib/types";

export function kanjiCharacters(text: string): string[] {
  return [...new Set(text.match(/\p{Unified_Ideograph}/gu) ?? [])];
}

export function vocabularyContainingKanji(
  words: readonly VocabWord[],
  character: string,
  kanjiLevel: JlptLevel,
): VocabWord[] {
  return words.filter((word) =>
    (kanjiLevel === "N1" || word.jlpt === "N1") &&
    !word.isHidden &&
    !word.needsReview &&
    word.word.includes(character)
  );
}
