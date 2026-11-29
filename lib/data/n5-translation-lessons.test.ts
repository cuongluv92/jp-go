import { describe, expect, it } from "vitest";
import { findN5TranslationLesson, n5TranslationLessons } from "./n5-translation-lessons";
import { n5ReadingReviews } from "./n5-reading-reviews";

describe("N5 translation workbook", () => {
  it("has 98 unique grammar lessons in contiguous order", () => {
    expect(n5TranslationLessons).toHaveLength(98);
    expect(new Set(n5TranslationLessons.map(l => l.id)).size).toBe(98);
    expect(new Set(n5TranslationLessons.map(l => l.pattern)).size).toBe(98);
    expect(n5TranslationLessons.map(l => l.number)).toEqual(Array.from({ length: 98 }, (_, i) => i + 1));
  });
  it("contains four complete original sentence pairs and vocabulary per lesson", () => {
    for (const lesson of n5TranslationLessons) {
      expect(lesson.pairs).toHaveLength(4);
      expect(lesson.pairs.every(p => p.vi.trim() && p.jp.trim())).toBe(true);
      expect(lesson.vocab.length).toBeGreaterThanOrEqual(3);
      expect(lesson.meaning.trim()).not.toBe("");
    }
    expect(n5TranslationLessons.flatMap(l => l.pairs)).toHaveLength(392);
  });
  it("resolves every lesson by grammar ID and exact pattern fallback", () => {
    for (const lesson of n5TranslationLessons) {
      expect(findN5TranslationLesson(lesson.id, "")).toBe(lesson);
      expect(findN5TranslationLesson("unknown", lesson.pattern)).toBe(lesson);
    }
    expect(findN5TranslationLesson("unknown", "unknown")).toBeUndefined();
  });
  it("provides one reading review for every five lessons plus the last partial group", () => {
    expect(n5ReadingReviews.map(r => r.start)).toEqual(Array.from({ length: 20 }, (_, i) => i * 5 + 1));
    for (const review of n5ReadingReviews) {
      expect(review.passage.trim()).not.toBe("");
      expect(review.questions).toHaveLength(2);
      expect(review.questions.every(q => q.q.trim() && q.a.trim())).toBe(true);
    }
  });
});
