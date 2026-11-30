import type { N5TranslationLesson } from "./n5-translation-lessons";
import type { FuriganaToken } from "@/lib/japanese-text";
import type { ReadingReview } from "./reading-review-types";

export type N5FuriganaMap = Record<string, FuriganaToken[]>;

export function passageText(lesson: N5TranslationLesson, read: boolean) {
  const lines = lesson.pairs.map(p => read ? p.jp : p.vi);
  return lines.join(lines.some(line => /^[AB][：:]/.test(line)) ? "\n" : read ? "" : " ");
}
export function reviewText(text: string) {
  return text.replace(/([^\n])([AB]：)/g, "$1\n$2");
}

/** Shared by API generation and client validation; all visible Japanese has tokens. */
export function readingReviewTexts(review: ReadingReview): string[] {
  return [review.titleJp,reviewText(review.passage),...review.questions.flatMap(q=>[
    q.q,q.a,...(q.choices??[]).map(c=>c.jp),...(q.evidenceJp?[q.evidenceJp]:[]),
  ])];
}

// Preserve original text and use only correctly positioned contextual readings.
export function rubyParts(text: string, tokens: FuriganaToken[] = []) {
  const parts: { text: string; reading?: string; start: number }[] = [];
  let cursor = 0;
  for (const t of [...tokens].sort((a,b) => (a.start ?? -1) - (b.start ?? -1))) {
    if (t.lookupOnly) continue;
    const start = t.start;
    if (start === undefined || !Number.isInteger(start) || start < cursor || !t.surface || !/^[ぁ-ゖー]+$/u.test(t.reading) || text.slice(start,start+t.surface.length)!==t.surface) continue;
    if (start > cursor) parts.push({text:text.slice(cursor,start),start:cursor});
    parts.push({text:t.surface,reading:t.reading,start});
    cursor = start + t.surface.length;
  }
  if (cursor < text.length) parts.push({text:text.slice(cursor),start:cursor});
  return parts;
}
