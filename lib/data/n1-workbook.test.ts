import { describe, expect, it } from "vitest";
import { findN1TranslationLesson, n1Conversations, n1ReadingReviews, n1TranslationLessons } from "./n1-workbook";
import { hasReadingChoices } from "./reading-review-types";

describe("N1 workbook", () => {
  it("connects each grammar ID to its lesson and bilingual conversation", () => {
    expect(n1TranslationLessons).toHaveLength(108);
    expect(n1Conversations).toHaveLength(108);
    expect(new Set(n1TranslationLessons.map((lesson) => lesson.id)).size).toBe(108);
    expect(new Set(n1Conversations.map((lesson) => lesson.id)).size).toBe(108);
    for (const [index, lesson] of n1TranslationLessons.entries()) {
      expect(lesson.number).toBe(index + 1);
      expect(findN1TranslationLesson(lesson.id)).toBe(lesson);
      expect(lesson.pairs.length).toBeGreaterThanOrEqual(4);
      expect(lesson.pairs.every(({ jp, vi }) => jp.trim() && vi.trim())).toBe(true);
      const conversation = n1Conversations.find((item) => item.id === lesson.id);
      expect(conversation?.number).toBe(lesson.number);
      expect(conversation?.turns.every(({ jp, vi }) => jp.trim() && vi.trim())).toBe(true);
    }
  });

  it("contains a translated review with one supported answer and four explained options per question", () => {
    expect(n1ReadingReviews).toHaveLength(36);
    expect(n1ReadingReviews.map((review) => review.start)).toEqual(Array.from({ length: 36 }, (_, index) => index * 3 + 1));
    expect(n1ReadingReviews.flatMap((review) => review.questions)).toHaveLength(90);
    for (const review of n1ReadingReviews) {
      expect(hasReadingChoices(review)).toBe(true);
      for (const question of review.questions) {
        expect(review.passage).toContain(question.evidenceJp);
        expect(new Set(question.choices?.map((choice) => choice.jp)).size).toBe(4);
      }
    }
  });
});
